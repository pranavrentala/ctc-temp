import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Newspaper, Clock } from 'lucide-react';

interface NewsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  article: any | null;
  newArticle: any;
  onSave: () => void;
  onChange: (article: any) => void;
  onCancel: () => void;
}

export default function NewsDialog({
  open,
  onOpenChange,
  article,
  newArticle,
  onSave,
  onChange,
  onCancel,
}: NewsDialogProps) {
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader className="text-center">
          <div className="mx-auto mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 flex items-center justify-center">
              <Newspaper className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <DialogTitle className="text-2xl font-bold text-center">
            {article ? 'Edit News Article' : 'Create New Article'}
          </DialogTitle>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Feature coming soon
          </p>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/30 mb-4">
              <Clock className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">
              News Management Under Development
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              The news management feature is currently being developed. You'll soon be able to create, edit, and publish news articles with rich formatting and scheduling options.
            </p>
            
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg mb-4">
              <h4 className="font-medium text-slate-800 dark:text-slate-200 mb-2">
                Planned Features:
              </h4>
              <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1 text-left">
                <li className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                  Rich text editor for article content
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                  Article categories and tags
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                  Scheduled publishing
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                  Featured images and media
                </li>
              </ul>
            </div>
          </div>
          
          <DialogFooter className="justify-center">
            <Button
              variant="outline"
              onClick={onCancel}
              className="px-8"
            >
              Close
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}