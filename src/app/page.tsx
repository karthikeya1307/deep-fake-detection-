'use client';

import { useState, useRef, type DragEvent } from 'react';
import Image from 'next/image';
import { analyzeUploadedImage } from '@/ai/flows/analyze-uploaded-image';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { UploadCloud, Loader2, Sparkles, CheckCircle2, AlertTriangle, FileImage } from 'lucide-react';
import HistoryTable from '@/components/deepfake-app/history-table';
import AppHeader from '@/components/deepfake-app/header';

type Analysis = {
  image: string;
  result: string;
  timestamp: string;
};

export default function Home() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [history, setHistory] = useState<Analysis[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUri = e.target?.result as string;
        setPreviewUrl(dataUri);
        setResult(null);
      };
      reader.readAsDataURL(file);
    } else {
      toast({
        variant: 'destructive',
        title: 'Invalid File Type',
        description: 'Please upload a valid image file (PNG, JPG, etc.).',
      });
    }
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };
  
  const handleAnalyze = async () => {
    if (!previewUrl) {
      toast({
        variant: 'destructive',
        title: 'No Image',
        description: 'Please upload an image to analyze.',
      });
      return;
    }

    setIsAnalyzing(true);
    setResult(null);

    try {
      const { analysisResult } = await analyzeUploadedImage({ photoDataUri: previewUrl });
      setResult(analysisResult);
      const newAnalysis: Analysis = {
        image: previewUrl,
        result: analysisResult,
        timestamp: new Date().toLocaleString(),
      };
      setHistory(prev => [newAnalysis, ...prev]);
    } catch (error) {
      console.error('Analysis failed:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'Something went wrong. Please try again.',
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <AppHeader />
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8">
        <div className="grid gap-8 lg:grid-cols-5">
          <Card
            className={`lg:col-span-2 transition-all duration-300 ${isDragging ? 'border-primary ring-2 ring-primary' : ''}`}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <CardHeader>
              <CardTitle>Upload Image</CardTitle>
              <CardDescription>Drag & drop an image or click to select one.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center space-y-4">
              <div
                className="w-full h-48 border-2 border-dashed rounded-lg flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary/80 transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                <UploadCloud className="h-10 w-10 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">
                  {isDragging ? 'Drop the image here' : 'Drag & drop or click to upload'}
                </p>
              </div>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={(e) => e.target.files && handleFile(e.target.files[0])}
              />
               <Button onClick={() => fileInputRef.current?.click()} variant="outline">
                <FileImage className="mr-2 h-4 w-4" />
                Choose Image
              </Button>
            </CardContent>
            <CardFooter>
              <Button
                onClick={handleAnalyze}
                disabled={!previewUrl || isAnalyzing}
                className="w-full"
              >
                {isAnalyzing ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Analyze Image
              </Button>
            </CardFooter>
          </Card>

          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Analysis Result</CardTitle>
              <CardDescription>The verdict on your uploaded image.</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center min-h-[264px] relative">
              {previewUrl ? (
                <Image
                  src={previewUrl}
                  alt="Uploaded preview"
                  width={400}
                  height={400}
                  className="rounded-lg object-contain max-w-full max-h-[300px]"
                />
              ) : (
                <div className="text-center text-muted-foreground">
                  <FileImage className="mx-auto h-12 w-12" />
                  <p>Your image will appear here</p>
                </div>
              )}
               {isAnalyzing && (
                <div className="absolute inset-0 bg-background/80 flex flex-col items-center justify-center rounded-lg">
                  <Loader2 className="h-10 w-10 animate-spin text-primary" />
                  <p className="mt-4 text-lg font-semibold">Analyzing...</p>
                </div>
              )}
            </CardContent>
            <CardFooter className="justify-center">
              {!isAnalyzing && result ? (
                 <Badge variant={result === 'Real' ? 'secondary' : 'destructive'} className="text-lg py-2 px-4 rounded-full">
                  {result === 'Real' ? <CheckCircle2 className="mr-2 h-5 w-5" /> : <AlertTriangle className="mr-2 h-5 w-5" />}
                  {result}
                </Badge>
              ) : (
                 !isAnalyzing && <p className="text-muted-foreground">Upload an image and click analyze.</p>
              )}
            </CardFooter>
          </Card>
        </div>

        <div className="mt-12">
          <HistoryTable history={history} />
        </div>
      </main>
    </div>
  );
}
