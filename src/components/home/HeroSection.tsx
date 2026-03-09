import { useNavigate } from 'react-router-dom';
import { ArrowRight, Users, Calendar, Image } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CountUp from '../CountUp';

export const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[90vh] gradient-hero overflow-hidden">

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-80 h-80 bg-lavender/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: '1s' }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium">Welcome to Our Community</span>
          </div>

          {/* Main Heading */}
   <h1
  className="font-heading leading-snug text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-5 animate-fade-in"
  style={{ animationDelay: '0.1s' }}
>
  CUJ Telugu
  <span className="block text-gradient mt-4">Community</span>
</h1>

<p
  className="text-2xl md:text-3xl text-primary/80 mb-6 animate-fade-in"
  style={{ animationDelay: '0.2s' }}
>
  తెలుగు సమాజానికి స్వాగతం.
</p>


          {/* Description */}
          <p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in"
            style={{ animationDelay: '0.2s' }}
          >
            A vibrant family united by language, culture, and values. Join us in celebrating
            our heritage and building lasting connections at Central University of Jharkhand.
          </p>

         

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-6 max-w-lg mx-auto animate-fade-in"
            style={{ animationDelay: '0.4s' }}
          >
            {/* Members */}
            <div className="text-center p-4 rounded-xl bg-background/60 backdrop-blur-sm shadow-soft">
              <Users className="w-6 h-6 mx-auto mb-2 text-primary" />
              <p className="text-2xl font-bold text-foreground">
                <CountUp end={200} />
              </p>
              <p className="text-xs text-muted-foreground">Members</p>
            </div>

            {/* Events/Year */}
            <div className="text-center p-4 rounded-xl bg-background/60 backdrop-blur-sm shadow-soft">
              <Calendar className="w-6 h-6 mx-auto mb-2 text-primary" />
              <p className="text-2xl font-bold text-foreground">
                <CountUp end={15} />
              </p>
              <p className="text-xs text-muted-foreground">Events/Year</p>
            </div>

            {/* Memories */}
            <div className="text-center p-4 rounded-xl bg-background/60 backdrop-blur-sm shadow-soft">
              <Image className="w-6 h-6 mx-auto mb-2 text-primary" />
              <p className="text-2xl font-bold text-foreground">
                <CountUp end={500} />
              </p>
              <p className="text-xs text-muted-foreground">Memories</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>

    </section>
  );
};
