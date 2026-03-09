import { useNavigate } from 'react-router-dom';
import { ArrowRight, Newspaper, Trophy, Users, Megaphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect, useState } from 'react';
import React from "react";

interface NewsItem {
  id: number;
  title: string;
  description: string;
  date: string;
  category: string;
}

export const NewsSection = () => {
  const navigate = useNavigate();
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await fetch('/api/news');
      const data = await response.json();
      setNewsItems(data.slice(0, 4)); // Show only first 4 items on home page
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
      default:
        return Newspaper;
    }
  };

  const handleNewsClick = async (id: number) => {
    try {
      const response = await fetch(`/api/news/${id}`);
      const newsData = await response.json();
      
      // Show popup with news details
      alert(`
        ${newsData.title}
        
        ${newsData.description}
        
        Posted On: ${newsData.date}
        Type: ${newsData.category}
      `);
    } catch (error) {
      console.error('Error fetching news details:', error);
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-4">
            <Newspaper className="w-4 h-4" />
            <span className="text-sm font-medium">Stay Updated</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Latest News & Announcements
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Keep up with the latest happenings, achievements, and updates from our Telugu community
          </p>
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {newsItems.map((news, index) => {
            const Icon = getIconByCategory(news.category);
            
            return (
              <Card 
                key={news.id} 
                className="group hover:shadow-card transition-all duration-300 border-border/50 overflow-hidden animate-fade-in cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => handleNewsClick(news.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
                      {news.category}
                    </span>
                  </div>
                  <CardTitle className="text-lg font-heading mt-4 group-hover:text-primary transition-colors duration-300">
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

        {/* View All Button */}
        <div className="text-center">
          <Button variant="outline" size="lg" onClick={() => navigate('/news')}>
            View All News
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};