import { Layout } from '@/components/layout/Layout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Clock, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { format, parse, isAfter, isBefore } from 'date-fns';
import { API_BASE_URL } from '@/config/api';

// Updated interface to match backend response
interface BackendEvent {
  id: number;
  eventName: string;
  eventDescription: string;
  date: string; // Format: "d-M-yyyy" e.g., "4-2-2026"
  time: string; // Format: "HH:mm" e.g., "22:49"
  venue: string;
  postedOn?: string;
}

// Frontend interface for display
interface DisplayEvent {
  id: number;
  title: string;
  description: string;
  date: string; // Formatted date for display
  time: string; // Time for display
  venue: string;
  emoji: string;
  status: 'upcoming' | 'past';
  
  rawDate: Date; // For sorting and comparison
}

const Events = () => {
  const [events, setEvents] = useState<DisplayEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  useEffect(() => {
    fetchEvents();
  }, []);

  // Helper function to parse backend date format "d-M-yyyy" to Date object
  const parseBackendDate = (dateString: string): Date => {
    try {
      // Parse "d-M-yyyy" to Date object
      const parts = dateString.split('-');
      if (parts.length === 3) {
        const day = parseInt(parts[0]);
        const month = parseInt(parts[1]) - 1; // Months are 0-indexed
        const year = parseInt(parts[2]);
        return new Date(year, month, day);
      }
      return new Date(dateString);
    } catch (error) {
      console.error('Error parsing date:', error);
      return new Date();
    }
  };

  // Get emoji based on event name or category
  const getEventEmoji = (eventName: string): string => {
    const name = eventName.toLowerCase();
    
    if (name.includes('workshop') || name.includes('seminar') || name.includes('training')) {
      return '🎓';
    } else if (name.includes('networking') || name.includes('meetup') || name.includes('mixer')) {
      return '🤝';
    } else if (name.includes('party') || name.includes('celebration') || name.includes('festival')) {
      return '🎉';
    } else if (name.includes('sports') || name.includes('game') || name.includes('tournament')) {
      return '⚽';
    } else if (name.includes('concert') || name.includes('music') || name.includes('performance')) {
      return '🎵';
    } else if (name.includes('conference') || name.includes('summit') || name.includes('forum')) {
      return '🎤';
    } else if (name.includes('alumni') || name.includes('reunion')) {
      return '👨‍🎓';
    } else if (name.includes('career') || name.includes('job') || name.includes('fair')) {
      return '💼';
    } else if (name.includes('cultural') || name.includes('heritage')) {
      return '🎭';
    } else if (name.includes('charity') || name.includes('fundraiser') || name.includes('donation')) {
      return '❤️';
    } else {
      // Default emojis based on month or random
      const emojis = ['🎯', '✨', '🌟', '🎨', '📚', '🏛️', '🌱', '🚀', '💡', '🏆'];
      return emojis[Math.floor(Math.random() * emojis.length)];
    }
  };

  // Calculate attendees count (simulated based on event type)
  const calculateAttendees = (eventName: string): number => {
    const name = eventName.toLowerCase();
    const now = new Date();
    
    // Base attendees based on event type
    let base = 50;
    
    if (name.includes('workshop') || name.includes('seminar')) {
      base = 30;
    } else if (name.includes('conference') || name.includes('summit')) {
      base = 200;
    } else if (name.includes('party') || name.includes('celebration')) {
      base = 150;
    } else if (name.includes('networking') || name.includes('meetup')) {
      base = 80;
    } else if (name.includes('alumni') || name.includes('reunion')) {
      base = 120;
    }
    
    // Add some randomness
    return base + Math.floor(Math.random() * 50);
  };

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/api/events`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const backendEvents: BackendEvent[] = await response.json();
      const now = new Date();
      
      // Transform backend events to frontend display format
      const displayEvents: DisplayEvent[] = backendEvents.map(event => {
        const eventDate = parseBackendDate(event.date);
        
        // Parse time if needed (some times might have seconds)
        let displayTime = event.time;
        if (event.time.includes(':')) {
          const [hours, minutes] = event.time.split(':');
          displayTime = `${hours}:${minutes}`;
        }
        
        return {
          id: event.id,
          title: event.eventName,
          description: event.eventDescription,
          date: format(eventDate, 'MMMM dd, yyyy'), // Format for display
          time: displayTime,
          venue: event.venue,
          emoji: getEventEmoji(event.eventName),
          status: isAfter(eventDate, now) ? 'upcoming' : 'past',
          
          rawDate: eventDate // Store for sorting
        };
      });

      // Sort events: upcoming events by date (ascending), past events by date (descending)
      const sortedEvents = displayEvents.sort((a, b) => {
        if (a.status === 'upcoming' && b.status === 'upcoming') {
          return a.rawDate.getTime() - b.rawDate.getTime(); // Upcoming: oldest first
        } else if (a.status === 'past' && b.status === 'past') {
          return b.rawDate.getTime() - a.rawDate.getTime(); // Past: newest first
        } else if (a.status === 'upcoming' && b.status === 'past') {
          return -1; // Upcoming before past
        } else {
          return 1; // Past after upcoming
        }
      });

      setEvents(sortedEvents);
      setError(null);
    } catch (err) {
      console.error('Error fetching events:', err);
      setError('Failed to load events. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const filteredEvents = events.filter(event => event.status === activeTab);

  return (
    <Layout>
      <div className="min-h-screen py-10">
        {/* Hero Section */}
        <div className="gradient-hero py-16 mb-10">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
              <Calendar className="w-4 h-4" />
              <span className="text-sm font-medium">Mark Your Calendar</span>
            </div>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              University Events
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Don't miss out on our exciting cultural celebrations and community gatherings throughout the year
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="container mx-auto px-4 mb-8">
          <div className="flex justify-center">
            <div className="inline-flex rounded-lg border border-border bg-background p-1">
              <button
                onClick={() => setActiveTab('upcoming')}
                className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                  activeTab === 'upcoming'
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Upcoming Events
              </button>
              <button
                onClick={() => setActiveTab('past')}
                className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                  activeTab === 'past'
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Past Events
              </button>
            </div>
          </div>
        </div>

        {/* Events List */}
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
              <p className="text-muted-foreground">Loading events...</p>
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <p className="text-red-500 mb-4">{error}</p>
              <button
                onClick={fetchEvents}
                className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                Retry
              </button>
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📅</div>
              <h3 className="text-xl font-semibold mb-2">No {activeTab} events found</h3>
              <p className="text-muted-foreground">
                {activeTab === 'upcoming'
                  ? 'Check back later for upcoming events!'
                  : 'No past events to display.'}
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-6 max-w-4xl mx-auto">
                {filteredEvents.map((event, index) => (
                  <Card 
                    key={event.id} 
                    className="group overflow-hidden border-2 border-border/50 hover:border-primary/30 hover:shadow-card transition-all duration-300 animate-slide-in-left"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <CardContent className="p-0">
                      <div className="flex flex-col lg:flex-row">
                        {/* Date Badge */}
                        <div className="lg:w-56 p-8 flex items-center justify-center bg-gradient-to-br from-primary/10 to-lavender/10">
                          <div className="text-center">
                            <span className="text-6xl mb-3 block">{event.emoji}</span>
                            <Badge 
                              variant="outline" 
                              className={`bg-background ${
                                event.status === 'upcoming' 
                                  ? 'text-green-600 border-green-200' 
                                  : 'text-gray-600 border-gray-200'
                              }`}
                            >
                              {event.status === 'upcoming' ? 'Upcoming' : 'Past'}
                            </Badge>
                            <p className="text-sm text-muted-foreground mt-2">
                              {event.date}
                            </p>
                          </div>
                        </div>
                        
                        {/* Content */}
                        <div className="flex-1 p-6 lg:p-8">
                          <h3 className="font-heading text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                            {event.title}
                          </h3>
                          <p className="text-muted-foreground leading-relaxed mb-6">
                            {event.description}
                          </p>
                          
                          <div className="grid sm:grid-cols-2 gap-4 text-sm">
                            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                              <Calendar className="w-5 h-5 text-primary" />
                              <div>
                                <p className="text-xs text-muted-foreground">Date</p>
                                <p className="font-medium text-foreground">{event.date}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                              <Clock className="w-5 h-5 text-primary" />
                              <div>
                                <p className="text-xs text-muted-foreground">Time</p>
                                <p className="font-medium text-foreground">{event.time}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 sm:col-span-2">
                              <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                              <div>
                                <p className="text-xs text-muted-foreground">Venue</p>
                                <p className="font-medium text-foreground">{event.venue}</p>
                              </div>
                            </div>
                          </div>

                         
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <p className="text-center text-muted-foreground mt-10">
                {activeTab === 'upcoming' ? 'All members are welcome! 🎉' : 'Thank you for attending our past events! 🙏'}
              </p>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Events;