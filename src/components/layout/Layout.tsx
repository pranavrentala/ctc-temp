import { ReactNode, useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Menu,
  User,
  LogOut,
  Shield,
  Instagram,
  Linkedin,
  Youtube,
} from 'lucide-react';

/* Enhanced Sun icon - for dark mode (click to switch to light) */
const SunIcon = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

/* Enhanced Moon icon - for light mode (click to switch to dark) */
const MoonIcon = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { fetchSocialLinks, DEFAULT_SOCIAL_LINKS, type SocialLink } from '@/config/site';

const XIcon = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
const FacebookIcon = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

interface LayoutProps {
  children: ReactNode;
  showFooter?: boolean;
}

/* ------------------ Data ------------------ */

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  instagram: Instagram,
  youtube: Youtube,
  linkedin: Linkedin,
  twitter: XIcon,
  facebook: FacebookIcon,
};

// Navigation items - when on a page, that item is replaced with Home
const allNavItems = [
  { name: 'About Us', href: '/about' },
  { name: 'News', href: '/news' },
  { name: 'Events', href: '/events' },
  { name: 'Contact Cards', href: '/contacts' },
  { name: 'Gallery', href: '/gallery' },
];

/* ------------------ Layout ------------------ */

export const Layout = ({ children, showFooter = true }: LayoutProps) => {
  const { user, isAuthenticated, logout, isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);

  useEffect(() => {
    fetchSocialLinks().then(setSocialLinks);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  // Dynamic nav: when on a page, replace that nav item with Home
  const displayNavItems = allNavItems.map((item) =>
    location.pathname === item.href ? { name: 'Home', href: '/' } : item
  );

  const NavLinks = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      {displayNavItems.map((item) => (
        <Link
          key={`${item.name}-${item.href}`}
          to={item.href}
          className={`font-serif text-black dark:text-white ${
            isActive(item.href)
              ? 'font-semibold bg-primary/10'
              : 'hover:bg-accent/50'
          } transition-all duration-300 ${mobile ? 'block py-3 px-4 rounded-lg text-base' : ''}`}
        >
          {item.name}
        </Link>
      ))}
    </>
  );

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-all duration-500 ease-in-out">
      {/* ================= HEADER ================= */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-500 ease-in-out animate-slide-down ${
          scrolled
            ? 'border-b border-border bg-background shadow-sm'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 md:h-20 items-center justify-between gap-4">
            {/* Left: Logo Only */}
            <Link 
              to="/" 
              className="flex items-center space-x-3 group transition-transform duration-300 hover:scale-105"
            >
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-lg transition-all duration-500 group-hover:shadow-xl group-hover:rotate-6">
                <span className="text-white font-bold text-xl">త</span>
              </div>
              <span className="hidden sm:flex flex-col leading-tight">
                <span className="font-bold text-base text-black dark:text-white">CUJ Telugu</span>
                <span className="text-xs text-black/70 dark:text-white/70">Community</span>
              </span>
            </Link>

            {/* Middle: Navigation Menu - Hidden on mobile */}
            <nav className="hidden lg:flex items-center space-x-1 flex-1 justify-center max-w-2xl">
              {displayNavItems.map((item) => (
                <Link
                  key={`${item.name}-${item.href}`}
                  to={item.href}
                  className={`px-4 py-2 rounded-lg text-sm font-serif transition-all duration-300 ${
                    isActive(item.href)
                      ? 'text-black dark:text-white font-semibold bg-primary/10 scale-105'
                      : 'text-black dark:text-white hover:bg-accent/50'
                  } hover:scale-105 active:scale-95`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Right: Theme Toggle + Auth - Hidden on mobile */}
            <div className="hidden lg:flex items-center space-x-3">
              {/* Theme Toggle - Sun (light mode) / Moon (dark mode) */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="rounded-full h-10 w-10 transition-all duration-500 hover:bg-accent hover:scale-110 active:scale-95"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? (
                  <MoonIcon className="h-5 w-5 text-slate-700 transition-transform duration-500" />
                ) : (
                  <SunIcon className="h-5 w-5 text-amber-300 transition-transform duration-500" />
                )}
              </Button>

              {/* Auth Buttons */}
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      className="flex items-center space-x-2 h-10 px-4 transition-all duration-300 hover:bg-accent hover:scale-105"
                    >
                      <User className="h-5 w-5" />
                      <span className="hidden sm:inline font-medium">{user?.name?.split(' ')[0]}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem asChild>
                      <Link to="/profile" className="flex items-center">
                        <User className="mr-2 h-4 w-4" />
                        My Profile
                      </Link>
                    </DropdownMenuItem>
                    {isAdmin && (
                      <DropdownMenuItem asChild>
                        <Link to="/admin" className="flex items-center">
                          <Shield className="mr-2 h-4 w-4" />
                          Admin Panel
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={logout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="hidden md:flex items-center space-x-2">
                  <Button 
                    variant="ghost" 
                    asChild
                    className="transition-all duration-300 hover:scale-105"
                  >
                    <Link to="/signin">Login</Link>
                  </Button>
                  <Button 
                    asChild
                    className="transition-all duration-300 hover:scale-105 active:scale-95"
                  >
                    <Link to="/signup">Sign Up</Link>
                  </Button>
                </div>
              )}
            </div>

            {/* Mobile Menu - Hamburger button on right corner for mobile */}
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="h-10 w-10 transition-all duration-300 hover:scale-110 hover:bg-accent">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <nav className="flex flex-col space-y-2 mt-8">
                  <NavLinks mobile />
                  <div className="flex flex-col space-y-2 pt-4 border-t">
                    {/* Theme Toggle in Mobile */}
                    <Button
                      variant="ghost"
                      onClick={toggleTheme}
                      className="justify-start w-full"
                    >
                      {theme === 'light' ? (
                        <>
                          <MoonIcon className="mr-2 h-4 w-4" />
                          Dark Mode
                        </>
                      ) : (
                        <>
                          <SunIcon className="mr-2 h-4 w-4" />
                          Light Mode
                        </>
                      )}
                    </Button>
                    {/* Auth Buttons */}
                    {isAuthenticated ? (
                      <>
                        <Button variant="ghost" asChild className="justify-start">
                          <Link to="/profile">
                            <User className="mr-2 h-4 w-4" />
                            My Profile
                          </Link>
                        </Button>
                        {isAdmin && (
                          <Button variant="ghost" asChild className="justify-start">
                            <Link to="/admin">
                              <Shield className="mr-2 h-4 w-4" />
                              Admin Panel
                            </Link>
                          </Button>
                        )}
                        <Button variant="ghost" onClick={logout} className="justify-start">
                          <LogOut className="mr-2 h-4 w-4" />
                          Logout
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button variant="ghost" asChild className="justify-start">
                          <Link to="/signin">Login</Link>
                        </Button>
                        <Button asChild className="justify-start">
                          <Link to="/signup">Sign Up</Link>
                        </Button>
                      </>
                    )}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* ================= MAIN ================= */}
      <main className="flex-1 pt-16 md:pt-20 animate-fade-in">
        {/* 80% Width Container with Smooth Transitions */}
        <div className="w-full mx-auto max-w-[80%] px-4 sm:px-6 lg:px-8 py-6 transition-all duration-700 ease-in-out">
          <div className="animate-fade-in-up">
            {children}
          </div>
        </div>
      </main>

      {/* ================= FOOTER ================= */}
      {showFooter && (
        <footer className="border-t bg-card mt-auto transition-all duration-500">
          <div className="w-full mx-auto max-w-2xl px-4 sm:px-6 py-6">
            <div className="flex flex-col items-center gap-6">
              {/* Social Icons - Centered, Enhanced */}
              <div className="flex justify-center gap-4">
                {socialLinks.length > 0 ? (
                  socialLinks.map((social) => {
                    const IconComponent = ICON_MAP[social.platform] || Instagram;
                    return (
                      <a
                        key={social.platform}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-full bg-secondary/80 flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300 shadow-md hover:shadow-lg"
                        aria-label={social.label}
                      >
                        <IconComponent className="w-6 h-6" />
                      </a>
                    );
                  })
                ) : (
                  DEFAULT_SOCIAL_LINKS.slice(0, 5).map((s) => {
                    const IconComponent = ICON_MAP[s.platform] || Instagram;
                    return (
                      <a
                        key={s.platform}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-full bg-secondary/80 flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300 shadow-md hover:shadow-lg"
                        aria-label={s.label}
                      >
                        <IconComponent className="w-6 h-6" />
                      </a>
                    );
                  })
                )}
              </div>
              {/* Copyright */}
              <p className="text-xs text-muted-foreground">
                © {new Date().getFullYear()} All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};
