import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ImageIcon, Plus } from 'lucide-react';

interface GalleryTabProps {
  images: any[];
  onAddImage: () => void;
  onEditImage: (image: any) => void;
  onDeleteImage: (id: number) => void;
}

export default function GalleryTab({
  images,
  onAddImage,
  onEditImage,
  onDeleteImage,
}: GalleryTabProps) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
            Gallery Management
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Coming Soon - Feature under development
          </p>
        </div>
        <Button 
          onClick={onAddImage}
          className="bg-indigo-600 hover:bg-indigo-700 text-white"
          disabled
        >
          <Plus className="w-4 h-4 mr-2" />
          Upload Image (Coming Soon)
        </Button>
      </div>

      {/* Coming Soon Message */}
      <Card className="border-0 shadow-lg">
        <CardContent className="p-12 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-900/30 dark:to-indigo-800/30 mb-6">
            <ImageIcon className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-3">
            Gallery Feature Coming Soon
          </h3>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 max-w-2xl mx-auto">
            We're currently developing an amazing gallery feature where you'll be able to 
            upload, organize, and manage images with categories, tags, and more.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-8">
            <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-700 bg-gradient-to-br from-slate-50 to-white dark:from-slate-800/50 dark:to-slate-900/50">
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 dark:text-blue-400 font-bold">1</span>
              </div>
              <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">
                Image Upload
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Upload multiple images with drag & drop support
              </p>
            </div>
            
            <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-700 bg-gradient-to-br from-slate-50 to-white dark:from-slate-800/50 dark:to-slate-900/50">
              <div className="w-12 h-12 rounded-full bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center mx-auto mb-4">
                <span className="text-violet-600 dark:text-violet-400 font-bold">2</span>
              </div>
              <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">
                Organize & Categorize
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Categorize images and add tags for easy searching
              </p>
            </div>
            
            <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-700 bg-gradient-to-br from-slate-50 to-white dark:from-slate-800/50 dark:to-slate-900/50">
              <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">3</span>
              </div>
              <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">
                Gallery Display
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Beautiful grid layout with hover effects and animations
              </p>
            </div>
          </div>

          <div className="inline-flex items-center space-x-2 text-slate-500 dark:text-slate-400">
            <div className="h-2 w-2 rounded-full bg-slate-400 animate-pulse"></div>
            <span>Estimated launch: Coming soon</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}