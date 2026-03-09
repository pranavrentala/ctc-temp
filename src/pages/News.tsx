import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Newspaper, Trophy, Users, Megaphone, Bell, Star } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NewsItem {
  id: number;
  title: string;
  description: string;
  date: string;
  category: string;
  featured: boolean;
}

const News = () => {
  const [allNews, setAllNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await fetch('/api/news');
      const data = await response.json();
      setAllNews(data);
    } catch (error) {
      console.error('Error fetching news:', error);
    }
  };

  const getIconByCategory = (category: string) => {
    switch (category) {
      case 'Event':
      case 'Volunteer':
        return Users;
      case 'Competition':
        return Trophy;
      case 'Announcement':
        return Megaphone;
      case 'Achievement':
        return Star;
      case 'Update':
        return Bell;
      default:
        return Newspaper;
    }
  };

  return (
    <Layout>
      <div className="min-h-screen py-10">
        {/* Hero Section */}
        <div className="gradient-hero py-16 mb-10">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
              <Newspaper className="w-4 h-4" />
              <span className="text-sm font-medium">Community Updates</span>
            </div>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              News & Announcements
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Stay updated with the latest happenings, achievements, and announcements from our Telugu community
            </p>
          </div>
        </div>

        {/* News Grid */}
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allNews.map((news, index) => {
              const Icon = getIconByCategory(news.category);
              
              return (
                <Card 
                  key={news.id} 
                  className={`group hover:shadow-card transition-all duration-300 border-border/50 overflow-hidden animate-fade-in ${news.featured ? 'ring-2 ring-primary/20' : ''}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all duration-300">
                        <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                      </div>
                      <div className="flex items-center gap-2">
                        {news.featured && (
                          <Badge variant="secondary" className="bg-gold/20 text-gold border-gold/30">
                            Featured
                          </Badge>
                        )}
                        <Badge variant="outline">{news.category}</Badge>
                      </div>
                    </div>
                    <CardTitle className="text-lg font-heading group-hover:text-primary transition-colors duration-300">
                      {news.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {news.description}
                    </p>
                    <p className="text-xs text-muted-foreground">{news.date}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default News;