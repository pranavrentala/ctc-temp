import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Users, GraduationCap, BookOpen, Calendar, Image, MessageSquare } from 'lucide-react';
import { useEffect, useState } from 'react';

const stats = [
  { label: 'Active Students', value: 150, icon: Users, color: 'from-primary to-primary-glow' },
  { label: 'Alumni Network', value: 500, icon: GraduationCap, color: 'from-secondary to-lavender-light' },
  { label: 'Professors', value: 25, icon: BookOpen, color: 'from-peach to-peach-light' },
];

const upcomingEvents = [
  {
    id: 1,
    title: 'Sankranti Celebrations',
    date: '2026-01-11',
    time: '11:00 AM',
    venue: 'Science Building, CUJ',
    description: 'Join us for traditional festivities, cultural programs, and seasonal treats!',
  },
  {
    id: 2,
    title: 'Ugadi Festival',
    date: '2026-03-22',
    time: '10:00 AM',
    venue: 'Main Auditorium, CUJ',
    description: 'Celebrate Telugu New Year with special performances and traditional food.',
  },
];

const Previews = [
  { id: 1, title: 'Sankranti 2025', image: '🎊' },
  { id: 2, title: 'Ugadi Celebrations', image: '🎉' },
  { id: 3, title: 'Cultural Night', image: '🎭' },
  { id: 4, title: 'Sports Day', image: '⚽' },
];

export default function Home() {
  const [counters, setCounters] = useState(stats.map(() => 0));

  useEffect(() => {
    stats.forEach((stat, index) => {
      let current = 0;
      const increment = stat.value / 50;
      const timer = setInterval(() => {
        current += increment;
        if (current >= stat.value) {
          current = stat.value;
          clearInterval(timer);
        }
        setCounters((prev) => {
          const newCounters = [...prev];
          newCounters[index] = Math.floor(current);
          return newCounters;
        });
      }, 30);
    });
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-secondary/5 to-peach/5 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-slide-up">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Welcome to{' '}
              <span className="gradient-text">CUJ Telugu Community</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              A vibrant family bringing together Telugu students, alumni, and professors at Central
              University of Jharkhand. Join us in celebrating our rich culture and heritage.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" asChild className="shadow-soft">
                <Link to="/signup">Join Community</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="shadow-soft">
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 text-6xl opacity-10 animate-pulse">🎨</div>
        <div className="absolute bottom-20 left-10 text-6xl opacity-10 animate-pulse">📚</div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <Card
                key={stat.label}
                className="p-6 hover-lift animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${stat.color}`}>
                    <stat.icon className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold">{counters[index]}+</div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Upcoming Events</h2>
            <p className="text-muted-foreground">Don't miss our exciting community gatherings</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {upcomingEvents.map((event, index) => (
              <Card
                key={event.id}
                className="p-6 hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                    <div className="text-sm text-muted-foreground space-y-1 mb-3">
                      <p>📅 {new Date(event.date).toLocaleDateString('en-US', { dateStyle: 'long' })}</p>
                      <p>🕒 {event.time}</p>
                      <p>📍 {event.venue}</p>
                    </div>
                    <p className="text-muted-foreground">{event.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="outline" size="lg" asChild>
              <Link to="/events">View All Events</Link>
            </Button>
          </div>
        </div>
      </section>

      {/*  Preview */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4"> Highlights</h2>
            <p className="text-muted-foreground">Moments from our vibrant community</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {Previews.map((item, index) => (
              <Card
                key={item.id}
                className="aspect-square hover-lift cursor-pointer animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-primary/5 to-secondary/5">
                  <div className="text-6xl mb-3">{item.image}</div>
                  <p className="text-sm font-medium text-center">{item.title}</p>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="outline" size="lg" asChild>
              <Link to="/">
                <Image className="mr-2 h-5 w-5" />
                Explore 
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Access */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Quick Access</h2>
            <p className="text-muted-foreground">Connect and engage with the community</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="p-8 text-center hover-lift cursor-pointer">
              <div className="inline-flex p-4 rounded-2xl bg-primary/10 mb-4">
                <MessageSquare className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Suggestion Box</h3>
              <p className="text-muted-foreground mb-4">Share your ideas and feedback</p>
              <Button variant="outline">Submit Suggestion</Button>
            </Card>
            <Card className="p-8 text-center hover-lift cursor-pointer">
              <div className="inline-flex p-4 rounded-2xl bg-secondary/10 mb-4">
                <Users className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Discussion Forum</h3>
              <p className="text-muted-foreground mb-4">Connect with fellow members</p>
              <Button variant="outline">Join Discussion</Button>
            </Card>
            <Card className="p-8 text-center hover-lift cursor-pointer">
              <div className="inline-flex p-4 rounded-2xl bg-peach/30 mb-4">
                <Calendar className="h-8 w-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Holiday Calendar</h3>
              <p className="text-muted-foreground mb-4">View upcoming holidays</p>
              <Button variant="outline">View Calendar</Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Community Description */}
      <section className="py-16 bg-gradient-to-br from-primary/5 via-secondary/5 to-peach/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Community</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The Telugu Community is a vibrant and welcoming family that brings together
              individuals connected by shared language, culture, and values. We strive to create a
              supportive space where trust, respect, and togetherness thrive. Through cultural
              celebrations, meaningful interactions, and mutual encouragement, we build strong bonds
              that make everyone feel at home. Whether you're seeking connection, culture, or
              community, we welcome you with warmth and belonging.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
