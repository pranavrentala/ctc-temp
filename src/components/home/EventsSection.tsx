import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { API_BASE_URL } from '@/config/api';

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  emoji?: string;
  logo?: string;
  color?: string;
  accentColor?: string;
  bgColor?: string;
}

interface ApiEvent {
  id: number;
  eventName?: string;
  title?: string;
  name?: string;
  description?: string;
  eventDate?: string;
  date?: string;
  eventTime?: string;
  time?: string;
  venue?: string;
  location?: string;
  [key: string]: any; // For other possible properties
}

export const EventsSection = () => {
  const navigate = useNavigate();
  const { ref, isVisible } = useScrollAnimation();
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [hoveredEvent, setHoveredEvent] = useState<number | null>(null);
  const autoSlideRef = useRef<NodeJS.Timeout | null>(null);
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch events from API
  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setIsLoading(true);
      console.log('Fetching events from API...');
      const response = await fetch(`${API_BASE_URL}/api/events`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch events: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log('API Response:', data);
      
      // Check if data is an array
      if (!Array.isArray(data)) {
        console.error('API response is not an array:', data);
        throw new Error('Invalid API response format');
      }
      
      const transformedEvents = data.map((apiEvent: ApiEvent, index: number) => {
        console.log(`Processing event ${index}:`, apiEvent);
        
        // Extract title from various possible field names
        const title = apiEvent.eventName || apiEvent.title || apiEvent.name || 'Untitled Event';
        
        // Extract date from various possible field names
        const dateString = apiEvent.eventDate || apiEvent.date || '';
        
        // Extract time from various possible field names
        const timeString = apiEvent.eventTime || apiEvent.time || 'Time TBD';
        
        // Extract venue from various possible field names
        const venue = apiEvent.venue || apiEvent.location || 'Venue TBD';
        
        // Extract description
        const description = apiEvent.description || '';
        
        // Color themes
        const colorThemes = [
          { color: 'bg-gradient-to-br from-amber-100/30 to-yellow-100/30', accentColor: 'border-amber-300', bgColor: 'bg-amber-100' },
          { color: 'bg-gradient-to-br from-blue-100/30 to-indigo-100/30', accentColor: 'border-blue-300', bgColor: 'bg-blue-100' },
          { color: 'bg-gradient-to-br from-red-100/30 to-orange-100/30', accentColor: 'border-red-300', bgColor: 'bg-red-100' },
          { color: 'bg-gradient-to-br from-green-100/30 to-emerald-100/30', accentColor: 'border-green-300', bgColor: 'bg-green-100' },
          { color: 'bg-gradient-to-br from-purple-100/30 to-pink-100/30', accentColor: 'border-purple-300', bgColor: 'bg-purple-100' }
        ];
        
        const theme = colorThemes[index % colorThemes.length];
        
        const transformedEvent: Event = {
          id: apiEvent.id || index + 1,
          title: title,
          description: description,
          date: dateString ? formatDate(dateString) : 'Date TBD',
          time: timeString,
          venue: venue,
          emoji: getEmojiForEvent(title, index),
          logo: getLogoForEvent(title, index),
          ...theme
        };
        
        console.log(`Transformed event ${index}:`, transformedEvent);
        return transformedEvent;
      });
      
      console.log('Transformed events:', transformedEvents);
      setUpcomingEvents(transformedEvents);
      setCurrentIndex(1);
    } catch (error) {
      console.error('Error fetching events:', error);
      setUpcomingEvents([]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      console.log('Formatting date:', dateString);
      // Try to parse the date string
      let date: Date;
      
      // Check if it's already a valid date string
      if (dateString.includes('T')) {
        // ISO format with time
        date = new Date(dateString);
      } else {
        // Try parsing as simple date string
        date = new Date(dateString + 'T00:00:00');
      }
      
      if (isNaN(date.getTime())) {
        console.warn('Invalid date:', dateString);
        return dateString;
      }
      
      const formatted = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      console.log('Formatted date:', formatted);
      return formatted;
    } catch (error) {
      console.error('Error formatting date:', error, dateString);
      return dateString;
    }
  };

  const getEmojiForEvent = (title: string, index: number) => {
    const titleLower = title.toLowerCase();
    const emojis = ['🎉', '🎊', '✨', '🌟', '🥳', '🎪', '🎭', '🎨', '🎤', '🎵'];
    
    if (titleLower.includes('festival') || titleLower.includes('celebration')) return '🎉';
    if (titleLower.includes('workshop') || titleLower.includes('seminar')) return '🎓';
    if (titleLower.includes('concert') || titleLower.includes('music')) return '🎵';
    if (titleLower.includes('art') || titleLower.includes('exhibition')) return '🎨';
    if (titleLower.includes('sports') || titleLower.includes('game')) return '⚽';
    if (titleLower.includes('food') || titleLower.includes('dinner')) return '🍽️';
    
    return emojis[index % emojis.length];
  };

  const getLogoForEvent = (title: string, index: number) => {
    const titleLower = title.toLowerCase();
    const logos = ['🎊', '✨', '🌟', '🎪', '🎭', '🎨', '🎤', '🎵', '🏆', '🎯'];
    
    if (titleLower.includes('festival')) return '🎪';
    if (titleLower.includes('workshop')) return '🔧';
    if (titleLower.includes('concert')) return '🎤';
    if (titleLower.includes('art')) return '🎨';
    if (titleLower.includes('sports')) return '🏆';
    
    return logos[index % logos.length];
  };

  const extendedEvents = upcomingEvents.length > 0 ? [
    upcomingEvents[upcomingEvents.length - 1],
    ...upcomingEvents,
    upcomingEvents[0],
  ] : [];

  // Infinite loop logic
  useEffect(() => {
    if (upcomingEvents.length === 0) return;
    
    if (currentIndex === extendedEvents.length - 1) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(1);
        setTimeout(() => setIsTransitioning(true), 50);
      }, 700);
      return () => clearTimeout(timeout);
    }
    
    if (currentIndex === 0) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(upcomingEvents.length);
        setTimeout(() => setIsTransitioning(true), 50);
      }, 700);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, upcomingEvents.length, extendedEvents.length]);

  // Auto slide
  useEffect(() => {
    if (upcomingEvents.length === 0) return;
    
    autoSlideRef.current = setInterval(() => {
      setIsTransitioning(true);
      setCurrentIndex(prev => prev + 1);
      setHoveredEvent(null);
    }, 5000);
    
    return () => {
      if (autoSlideRef.current) clearInterval(autoSlideRef.current);
    };
  }, [upcomingEvents.length]);

  const prevEvent = () => {
    if (upcomingEvents.length === 0) return;
    setIsTransitioning(true);
    setCurrentIndex(prev => prev - 1);
    setHoveredEvent(null);
    resetAutoSlide();
  };

  const nextEvent = () => {
    if (upcomingEvents.length === 0) return;
    setIsTransitioning(true);
    setCurrentIndex(prev => prev + 1);
    setHoveredEvent(null);
    resetAutoSlide();
  };

  const resetAutoSlide = () => {
    if (autoSlideRef.current) clearInterval(autoSlideRef.current);
    autoSlideRef.current = setInterval(() => {
      setIsTransitioning(true);
      setCurrentIndex(prev => prev + 1);
      setHoveredEvent(null);
    }, 5000);
  };

  const handleEventClick = () => {
    navigate('/events');
  };

  // Add a retry button for debugging
  const retryFetch = () => {
    fetchEvents();
  };

  if (isLoading) {
    return (
      <section ref={ref} className="py-16 bg-gradient-to-b from-background to-muted/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-4">
              <Calendar className="w-4 h-4" />
              <span className="text-sm font-medium">Mark Your Calendar</span>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Upcoming Events
            </h2>
          </div>
          <div className="relative max-w-4xl mx-auto rounded-xl overflow-hidden shadow-xl bg-gradient-to-br from-primary/5 to-secondary/5 h-[120px] md:h-[140px] flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
              <p className="text-muted-foreground">Loading events...</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (upcomingEvents.length === 0) {
    return (
      <section ref={ref} className="py-16 bg-gradient-to-b from-background to-muted/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-4">
              <Calendar className="w-4 h-4" />
              <span className="text-sm font-medium">Mark Your Calendar</span>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Upcoming Events
            </h2>
          </div>
          <div className="relative max-w-4xl mx-auto rounded-xl overflow-hidden shadow-xl bg-gradient-to-br from-primary/5 to-secondary/5 h-[120px] md:h-[140px] flex items-center justify-center">
            <div className="text-center">
              <p className="text-muted-foreground mb-4">No upcoming events found</p>
              <Button onClick={retryFetch} variant="outline" size="sm">
                Retry
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      className={`py-16 bg-gradient-to-b from-background to-muted/5 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-4 animate-pulse">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">Mark Your Calendar</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Upcoming Events
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto rounded-xl overflow-hidden shadow-xl bg-gradient-to-br from-primary/5 to-secondary/5 h-[120px] md:h-[140px] transform transition-all duration-300">
          <div 
            className="relative w-full h-full flex ease-in-out cursor-pointer"
            style={{ 
              transform: `translateX(-${currentIndex * 100}%)`,
              transition: isTransitioning ? 'transform 700ms cubic-bezier(0.4, 0, 0.2, 1)' : 'none'
            }}
            onClick={handleEventClick}
          >
            {extendedEvents.map((event, idx) => {
              const isHovered = hoveredEvent === event.id;
              
              return (
                <div 
                  key={`${event.id}-${idx}`} 
                  className="flex-shrink-0 w-full h-full relative group"
                  onMouseEnter={() => setHoveredEvent(event.id)}
                  onMouseLeave={() => setHoveredEvent(null)}
                >
                  <div className={`relative w-full h-full transition-transform duration-500 ease-out ${
                    isHovered ? 'scale-105' : 'scale-100'
                  }`}>
                    <div className={`absolute inset-0 ${event.color || 'bg-gradient-to-br from-primary/30 to-secondary/30'} opacity-80 transition-all duration-500 ${
                      isHovered ? 'brightness-110' : 'brightness-100'
                    }`}></div>
                    
                    <div className="relative h-full flex items-center justify-between px-6 md:px-10">
                      <div className="flex items-center gap-5 md:gap-8">
                        <div className={`w-14 h-14 md:w-16 md:h-16 rounded-full ${event.bgColor || 'bg-primary/20'} flex items-center justify-center text-2xl md:text-3xl transition-all duration-500 ${
                          isHovered ? 'scale-110 shadow-lg' : 'scale-100'
                        }`}>
                          {event.logo || '🎊'}
                        </div>
                        
                        <div className="transition-all duration-500">
                          <h3 className={`font-heading text-base md:text-lg font-bold text-foreground line-clamp-1 transition-all duration-500 ${
                            isHovered ? 'text-primary' : 'text-foreground'
                          }`}>
                            {event.title}
                          </h3>
                          <div className="flex items-center gap-2 mt-2">
                            <Calendar className={`w-3 h-3 md:w-4 md:h-4 transition-all duration-500 ${
                              isHovered ? 'text-primary scale-110' : 'text-muted-foreground'
                            }`} />
                            <span className={`text-sm md:text-base transition-all duration-500 ${
                              isHovered ? 'text-foreground font-medium' : 'text-muted-foreground'
                            }`}>
                              {event.date} • {event.time}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="hidden md:flex items-center gap-8">
                        <div className="flex items-center gap-2 transition-all duration-500">
                          <MapPin className={`w-4 h-4 transition-all duration-500 ${
                            isHovered ? 'text-primary scale-110' : 'text-muted-foreground'
                          }`} />
                          <span className={`text-sm transition-all duration-500 ${
                            isHovered ? 'text-foreground font-medium' : 'text-muted-foreground'
                          }`}>
                            {event.venue}
                          </span>
                        </div>
                        <div className={`text-3xl transition-all duration-500 ${
                          isHovered ? 'scale-110 opacity-70' : 'opacity-50'
                        }`}>
                          {event.emoji || '✨'}
                        </div>
                      </div>
                    </div>
                    
                    <div className={`absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent transition-all duration-500 ${
                      isHovered ? 'opacity-100' : 'opacity-0'
                    }`}></div>
                    
                    <div className={`absolute inset-0 border-2 transition-all duration-500 rounded-xl pointer-events-none ${
                      isHovered ? 'border-primary/40' : 'border-transparent'
                    }`}></div>
                  </div>
                </div>
              );
            })}
          </div>

          <button 
            onClick={(e) => {
              e.stopPropagation();
              prevEvent();
            }}
            onMouseEnter={() => setHoveredEvent(null)}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-30 p-1 text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
          </button>

          <button 
            onClick={(e) => {
              e.stopPropagation();
              nextEvent();
            }}
            onMouseEnter={() => setHoveredEvent(null)}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-30 p-1 text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
          </button>
        </div>

        <div className="text-center mt-8">
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate('/events')}
            className="group"
          >
            View All Events
            <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
};