import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Newspaper, Plus } from 'lucide-react';

interface NewsTabProps {
  onAddArticle: () => void;
  onEditArticle?: (article: any) => void;
}

export default function NewsTab({ onAddArticle }: NewsTabProps) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
            News Management
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Coming Soon - Feature under development
          </p>
        </div>
        <Button 
          onClick={onAddArticle}
          className="bg-blue-600 hover:bg-blue-700 text-white"
          disabled
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Article (Coming Soon)
        </Button>
      </div>

      {/* Coming Soon Message */}
      <Card className="border-0 shadow-lg">
        <CardContent className="p-12 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 mb-6">
            <Newspaper className="w-10 h-10 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-3">
            News Management Coming Soon
          </h3>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 max-w-2xl mx-auto">
            We're working on a comprehensive news management system where you'll be able to 
            create, edit, and publish news articles with rich formatting and scheduling options.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-8">
            <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-700 bg-gradient-to-br from-slate-50 to-white dark:from-slate-800/50 dark:to-slate-900/50">
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 dark:text-blue-400 font-bold">1</span>
              </div>
              <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">
                Article Creation
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Create and format news articles with rich text editor
              </p>
            </div>
            
            <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-700 bg-gradient-to-br from-slate-50 to-white dark:from-slate-800/50 dark:to-slate-900/50">
              <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mx-auto mb-4">
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">2</span>
              </div>
              <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">
                Categories & Tags
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Organize articles with categories and tags for easy navigation
              </p>
            </div>
            
            <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-700 bg-gradient-to-br from-slate-50 to-white dark:from-slate-800/50 dark:to-slate-900/50">
              <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">3</span>
              </div>
              <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">
                Scheduled Publishing
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Schedule articles to be published at specific dates and times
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