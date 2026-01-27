import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Upload, File, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface CBZFile {
  file: File;
  name: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  progress: number;
  episodeNumber?: number;
  error?: string;
  imageCount?: number;
}

interface BulkCBZUploaderProps {
  comicId: string;
  startingEpisodeNumber: number;
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

export function BulkCBZUploader({ comicId, startingEpisodeNumber, isOpen, onClose, onComplete }: BulkCBZUploaderProps) {
  const { toast } = useToast();
  const [files, setFiles] = useState<CBZFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [overallProgress, setOverallProgress] = useState(0);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);
    const cbzFiles = selectedFiles
      .filter(file => file.name.toLowerCase().endsWith('.cbz'))
      .map((file, index) => ({
        file,
        name: file.name.replace('.cbz', ''),
        status: 'pending' as const,
        progress: 0,
        episodeNumber: startingEpisodeNumber + index,
      }));

    if (cbzFiles.length !== selectedFiles.length) {
      toast({
        title: "Warning",
        description: "Only CBZ files are supported. Other files were filtered out.",
        variant: "destructive",
      });
    }

    setFiles(cbzFiles);
  };

  const extractCBZImages = async (file: File): Promise<string[]> => {
    try {
      // Import JSZip dynamically
      const JSZip = (await import('jszip')).default;
      const zip = new JSZip();
      
      const zipContent = await zip.loadAsync(file);
      const imageFiles = Object.keys(zipContent.files)
        .filter(filename => /\.(jpg|jpeg|png|gif|webp)$/i.test(filename))
        .sort(); // Sort to maintain order

      const imageUrls: string[] = [];

      for (const filename of imageFiles) {
        const imageFile = zipContent.files[filename];
        const blob = await imageFile.async('blob');
        
        // Upload to Supabase storage
        const sanitizedFilename = filename.replace(/[^a-zA-Z0-9.-]/g, '_');
        const storagePath = `${comicId}/${Date.now()}_${sanitizedFilename}`;
        
        const { data, error } = await supabase.storage
          .from('episode-images')
          .upload(storagePath, blob);

        if (error) throw error;

        // Get public URL
        const { data: { publicUrl } } = supabase.storage
          .from('episode-images')
          .getPublicUrl(storagePath);

        imageUrls.push(publicUrl);
      }

      return imageUrls;
    } catch (error) {
      console.error('Error extracting CBZ:', error);
      throw new Error('Failed to extract images from CBZ file');
    }
  };

  const processSingleFile = async (fileIndex: number): Promise<void> => {
    const cbzFile = files[fileIndex];
    
    try {
      // Update status to processing
      setFiles(prev => prev.map((f, i) => 
        i === fileIndex ? { ...f, status: 'processing', progress: 10 } : f
      ));

      // Extract images from CBZ
      setFiles(prev => prev.map((f, i) => 
        i === fileIndex ? { ...f, progress: 30 } : f
      ));

      const imageUrls = await extractCBZImages(cbzFile.file);

      setFiles(prev => prev.map((f, i) => 
        i === fileIndex ? { ...f, progress: 70, imageCount: imageUrls.length } : f
      ));

      // Create episode in database
      const episodeData = {
        comic_id: comicId,
        episode_number: cbzFile.episodeNumber!,
        title: cbzFile.name,
        content_text: `Episode ${cbzFile.episodeNumber} - Auto-imported from CBZ`,
        image_urls: imageUrls,
        is_published: false, // Start as draft
      };

      const { error } = await supabase
        .from('episodes')
        .insert(episodeData);

      if (error) throw error;

      // Update status to completed
      setFiles(prev => prev.map((f, i) => 
        i === fileIndex ? { ...f, status: 'completed', progress: 100 } : f
      ));

    } catch (error) {
      console.error(`Error processing file ${cbzFile.name}:`, error);
      setFiles(prev => prev.map((f, i) => 
        i === fileIndex ? { 
          ...f, 
          status: 'error', 
          progress: 0,
          error: error instanceof Error ? error.message : 'Unknown error'
        } : f
      ));
    }
  };

  const startProcessing = async () => {
    if (files.length === 0) return;

    setIsProcessing(true);
    setOverallProgress(0);

    try {
      for (let i = 0; i < files.length; i++) {
        await processSingleFile(i);
        setOverallProgress(((i + 1) / files.length) * 100);
      }

      const completedCount = files.filter(f => f.status === 'completed').length;
      const errorCount = files.filter(f => f.status === 'error').length;

      toast({
        title: "Bulk upload completed",
        description: `${completedCount} episodes created successfully${errorCount > 0 ? `, ${errorCount} failed` : ''}`,
      });

      if (completedCount > 0) {
        onComplete();
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const resetUploader = () => {
    setFiles([]);
    setOverallProgress(0);
    setIsProcessing(false);
  };

  const getStatusIcon = (status: CBZFile['status']) => {
    switch (status) {
      case 'pending':
        return <File className="w-4 h-4 text-muted-foreground" />;
      case 'processing':
        return <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'error':
        return <XCircle className="w-4 h-4 text-red-500" />;
    }
  };

  const getStatusBadge = (status: CBZFile['status']) => {
    switch (status) {
      case 'pending':
        return <Badge variant="secondary">Pending</Badge>;
      case 'processing':
        return <Badge variant="default">Processing</Badge>;
      case 'completed':
        return <Badge variant="default" className="bg-green-500">Completed</Badge>;
      case 'error':
        return <Badge variant="destructive">Error</Badge>;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            Bulk CBZ Upload
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 overflow-y-auto max-h-[70vh]">
          {files.length === 0 ? (
            <div className="space-y-4">
              <Alert>
                <AlertDescription>
                  Select multiple CBZ files to automatically create episodes. Each CBZ file will become one episode with its images extracted and uploaded.
                </AlertDescription>
              </Alert>

              <div className="border-2 border-dashed border-muted rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Select CBZ Files</h3>
                <p className="text-muted-foreground mb-4">
                  Choose multiple CBZ files to upload. They will be processed in order.
                </p>
                <input
                  type="file"
                  multiple
                  accept=".cbz"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="cbz-upload"
                />
                <label htmlFor="cbz-upload">
                  <Button asChild variant="outline">
                    <span className="cursor-pointer">
                      Choose CBZ Files
                    </span>
                  </Button>
                </label>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">
                  Files to Process ({files.length})
                </h3>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={resetUploader} disabled={isProcessing}>
                    Reset
                  </Button>
                  <Button 
                    onClick={startProcessing} 
                    disabled={isProcessing}
                    variant="hero"
                  >
                    {isProcessing ? 'Processing...' : 'Start Upload'}
                  </Button>
                </div>
              </div>

              {isProcessing && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Overall Progress</span>
                    <span>{Math.round(overallProgress)}%</span>
                  </div>
                  <Progress value={overallProgress} className="w-full" />
                </div>
              )}

              <div className="space-y-3">
                {files.map((file, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(file.status)}
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start mb-1">
                            <h4 className="font-medium truncate">{file.name}</h4>
                            {getStatusBadge(file.status)}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Episode #{file.episodeNumber}
                            {file.imageCount && ` • ${file.imageCount} images`}
                            {file.error && (
                              <div className="text-red-500 mt-1">{file.error}</div>
                            )}
                          </div>
                          {file.status === 'processing' && (
                            <Progress value={file.progress} className="w-full mt-2" />
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-between pt-4 border-t">
          <Button variant="outline" onClick={onClose} disabled={isProcessing}>
            {isProcessing ? 'Close When Done' : 'Close'}
          </Button>
          {files.length > 0 && !isProcessing && (
            <div className="text-sm text-muted-foreground">
              Episodes will start from #{startingEpisodeNumber}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}   