import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Layout } from '@/components/layout/Layout';
import { 
  LogIn, 
  Eye, 
  EyeOff, 
  Lock, 
  Mail, 
  User, 
  Sparkles, 
  AlertCircle,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { API_BASE_URL } from '@/config/api';

export default function SignIn() {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [pageLoaded, setPageLoaded] = useState(false);
  const [hoverState, setHoverState] = useState({
    userId: false,
    password: false,
    submit: false
  });
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const pageRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
    
    // Page entrance animation
    setPageLoaded(true);
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => {
      document.body.style.overflow = 'auto';
    }, 800);
    
    return () => clearTimeout(timer);
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    // Add CSS for animations
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes slideInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      
      @keyframes scaleIn {
        from { transform: scale(0.95); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      }
      
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }
      
      @keyframes pulse-glow {
        0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.5); }
        50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.8); }
      }
      
      @keyframes shimmer {
        0% { background-position: -200% 0; }
        100% { background-position: 200% 0; }
      }
      
      @keyframes gradient-shift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
      }
      
      .page-enter {
        animation: slideInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      
      .card-enter {
        animation: scaleIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      
      .fade-in {
        animation: fadeIn 0.8s ease-out forwards;
      }
      
      .float {
        animation: float 6s ease-in-out infinite;
      }
      
      .pulse-glow {
        animation: pulse-glow 2s ease-in-out infinite;
      }
      
      .shimmer-button {
        background: linear-gradient(
          90deg,
          transparent,
          rgba(255, 255, 255, 0.4),
          transparent
        );
        background-size: 200% 100%;
        animation: shimmer 2s infinite;
      }
      
      .gradient-border {
        position: relative;
        border: 2px solid transparent;
        background: linear-gradient(white, white) padding-box,
                    linear-gradient(45deg, #3b82f6, #8b5cf6, #ec4899) border-box;
        background-size: 200% 200%;
        animation: gradient-shift 3s ease infinite;
      }
      
      .dark .gradient-border {
        background: linear-gradient(#1f2937, #1f2937) padding-box,
                    linear-gradient(45deg, #3b82f6, #8b5cf6, #ec4899) border-box;
        background-size: 200% 200%;
        animation: gradient-shift 3s ease infinite;
      }
      
      .gradient-text {
        background: linear-gradient(45deg, #3b82f6, #8b5cf6, #ec4899);
        background-size: 200% 200%;
        animation: gradient-shift 3s ease infinite;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      
      .glass-morphism {
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.2);
      }
      
      .dark .glass-morphism {
        background: rgba(0, 0, 0, 0.2);
        border: 1px solid rgba(255, 255, 255, 0.1);
      }
      
      .input-focus-effect {
        transition: all 0.3s ease;
      }
      
      .input-focus-effect:focus {
        transform: translateY(-2px);
        box-shadow: 0 10px 30px rgba(59, 130, 246, 0.2);
      }
      
      .bg-grid-pattern {
        background-image: 
          linear-gradient(to right, #e5e7eb 1px, transparent 1px),
          linear-gradient(to bottom, #e5e7eb 1px, transparent 1px);
        background-size: 50px 50px;
      }
      
      .dark .bg-grid-pattern {
        background-image: 
          linear-gradient(to right, #374151 1px, transparent 1px),
          linear-gradient(to bottom, #374151 1px, transparent 1px);
      }
      
      .slide-right {
        animation: slideInLeft 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        animation-delay: var(--delay, 0s);
      }
      
      @keyframes slideInLeft {
        from { transform: translateX(20px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      
      .shadow-glass {
        box-shadow: 
          0 8px 32px 0 rgba(31, 38, 135, 0.37),
          inset 0 1px 0 0 rgba(255, 255, 255, 0.2);
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      if (style.parentNode) {
        style.parentNode.removeChild(style);
      }
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Backend API call
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          userId: userId.trim(),
          password: password
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Store token and user data
        localStorage.setItem('token', data.token);
        localStorage.setItem('currentUser', JSON.stringify(data.user));
        
        // Use context login
        const success = await login(userId, password);
        
        if (success) {
          // Show success toast
          toast({
            title: 'Welcome Back!',
            description: `Successfully logged in as ${data.user.name}`,
            className: 'bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0',
          });
          
          // Add form success animation
          if (formRef.current) {
            formRef.current.style.transform = 'scale(0.95)';
            formRef.current.style.opacity = '0.8';
          }
          
          // Navigate with animation
          setTimeout(() => {
            navigate('/');
          }, 500);
        } else {
          throw new Error('Login failed in context');
        }
      } else {
        throw new Error(data.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast({
        title: 'Login Failed',
        description: error instanceof Error ? error.message : 'Invalid credentials. Please try again.',
        variant: 'destructive',
      });
      
      // Shake animation for error
      if (formRef.current) {
        formRef.current.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
          if (formRef.current) {
            formRef.current.style.animation = '';
          }
        }, 500);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async (isAdmin = false) => {
    const demoUserId = isAdmin ? 'admin' : 'student';
    const demoPassword = 'admin123';
    
    setUserId(demoUserId);
    setPassword(demoPassword);
    
    // Show loading state
    setIsLoading(true);
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          userId: demoUserId,
          password: demoPassword
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('currentUser', JSON.stringify(data.user));
        
        const success = await login(demoUserId, demoPassword);
        
        if (success) {
          toast({
            title: 'Demo Login Successful!',
            description: `Logged in as ${data.user.name}`,
            className: 'bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0',
          });
          
          setTimeout(() => {
            navigate('/');
          }, 500);
        }
      }
    } catch (error) {
      // Fallback to context login if API fails
      const success = await login(demoUserId, demoPassword);
      if (success) {
        navigate('/');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <div 
        ref={pageRef}
        className={`min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-900 dark:via-gray-800/30 dark:to-gray-900 transition-all duration-1000 ${pageLoaded ? 'page-enter' : 'opacity-0'}`}
      >
        {/* Animated Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl float" 
               style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute top-60 -left-20 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-emerald-500/10 rounded-full blur-3xl float" 
               style={{ animationDelay: '1s' }}></div>
          <div className="absolute -bottom-40 right-1/3 w-72 h-72 bg-gradient-to-r from-pink-500/10 to-rose-500/10 rounded-full blur-3xl float" 
               style={{ animationDelay: '1.5s' }}></div>
          
          {/* Grid pattern */}
          <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]"></div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-12 md:py-24">
          <div className="max-w-6xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-12 md:mb-16">
              <div 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full backdrop-blur-md bg-white/10 dark:bg-black/10 border border-white/20 dark:border-black/20 shadow-glass mb-8 fade-in"
                style={{ animationDelay: '0.2s' }}
              >
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium tracking-wide gradient-text">WELCOME TO OUR COMMUNITY</span>
              </div>
              
              <h1 
                className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold mb-6 gradient-text fade-in"
                style={{ animationDelay: '0.4s' }}
              >
                Welcome Back
              </h1>
              
              <p 
                className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed fade-in"
                style={{ animationDelay: '0.6s' }}
              >
                Sign in to access your account and connect with the community
              </p>
            </div>

            {/* Centered Login Form */}
            <div className="flex justify-center items-center">
              <div className="w-full max-w-md">
                <Card 
                  className="backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-700/50 shadow-2xl overflow-hidden card-enter p-8"
                >
                  <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/60 mb-4">
                      <LogIn className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      Sign In to Your Account
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">
                      Enter your credentials to continue
                    </p>
                  </div>

                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                    {/* User ID/Email Field */}
                    <div className="space-y-3">
                      <Label htmlFor="userId" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                        <User className="w-4 h-4" />
                        User ID or Email
                      </Label>
                      <div 
                        className={`relative transition-all duration-300 ${hoverState.userId ? 'scale-[1.02]' : ''}`}
                        onMouseEnter={() => setHoverState(prev => ({ ...prev, userId: true }))}
                        onMouseLeave={() => setHoverState(prev => ({ ...prev, userId: false }))}
                      >
                        <Input
                          id="userId"
                          type="text"
                          placeholder="Enter your user ID or email"
                          value={userId}
                          onChange={(e) => setUserId(e.target.value)}
                          required
                          className="gradient-border pl-11 pr-4 py-3.5 input-focus-effect bg-white/50 dark:bg-gray-800/50"
                          disabled={isLoading}
                        />
                        <Mail className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                      </div>
                    </div>

                    {/* Password Field */}
                    <div className="space-y-3">
                      <Label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                        <Lock className="w-4 h-4" />
                        Password
                      </Label>
                      <div 
                        className={`relative transition-all duration-300 ${hoverState.password ? 'scale-[1.02]' : ''}`}
                        onMouseEnter={() => setHoverState(prev => ({ ...prev, password: true }))}
                        onMouseLeave={() => setHoverState(prev => ({ ...prev, password: false }))}
                      >
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          className="gradient-border pl-11 pr-11 py-3.5 input-focus-effect bg-white/50 dark:bg-gray-800/50"
                          disabled={isLoading}
                        />
                        <Lock className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                        >
                          {showPassword ? (
                            <EyeOff className="w-5 h-5" />
                          ) : (
                            <Eye className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Remember Me & Forgot Password */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="remember"
                          className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary/30"
                        />
                        <label htmlFor="remember" className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                          Remember me
                        </label>
                      </div>
                      <Link 
                        to="/forgot-password" 
                        className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                      >
                        Forgot password?
                      </Link>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      onMouseEnter={() => setHoverState(prev => ({ ...prev, submit: true }))}
                      onMouseLeave={() => setHoverState(prev => ({ ...prev, submit: false }))}
                      className={`w-full py-3.5 px-6 rounded-xl font-medium transition-all duration-500 ${
                        isLoading 
                          ? 'bg-gradient-to-r from-primary/80 to-primary/60 text-white cursor-not-allowed' 
                          : 'bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-white hover:shadow-2xl'
                      } ${hoverState.submit ? 'scale-[1.02]' : ''} active:scale-95 relative overflow-hidden group`}
                    >
                      <div className="flex items-center justify-center gap-3">
                        {isLoading ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            <span>Signing In...</span>
                          </>
                        ) : (
                          <>
                            <LogIn className="w-5 h-5" />
                            <span>Sign In</span>
                            <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                          </>
                        )}
                      </div>
                      <div className="absolute inset-0 shimmer-button opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </button>
                  </form>

                  {/* Divider */}
                  <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300/50 dark:border-gray-700/50"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-white/80 dark:bg-gray-900/80 text-gray-500 dark:text-gray-400">
                        Or continue with
                      </span>
                    </div>
                  </div>

                  {/* Demo Login Buttons */}
                  <div className="space-y-3">
                    <button
                      onClick={() => handleDemoLogin(true)}
                      disabled={isLoading}
                      className="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10 hover:from-blue-500/20 hover:to-purple-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/20 dark:border-blue-500/30 transition-all duration-300 hover:scale-[1.02] active:scale-95 group"
                    >
                      <div className="flex items-center justify-center gap-3">
                        <User className="w-5 h-5" />
                        <span className="font-medium">Login as Admin</span>
                        <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1" />
                      </div>
                    </button>

                    <button
                      onClick={() => handleDemoLogin(false)}
                      disabled={isLoading}
                      className="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-green-500/10 to-emerald-500/10 hover:from-green-500/20 hover:to-emerald-500/20 text-green-600 dark:text-green-400 border border-green-500/20 dark:border-green-500/30 transition-all duration-300 hover:scale-[1.02] active:scale-95 group"
                    >
                      <div className="flex items-center justify-center gap-3">
                        <User className="w-5 h-5" />
                        <span className="font-medium">Login as Student</span>
                        <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1" />
                      </div>
                    </button>
                  </div>

                  {/* Sign Up Link */}
                  <div className="mt-8 pt-6 border-t border-gray-300/50 dark:border-gray-700/50 text-center">
                    <p className="text-gray-600 dark:text-gray-400">
                      Don't have an account?{' '}
                      <Link 
                        to="/signup" 
                        className="font-semibold text-primary hover:text-primary/80 transition-colors group inline-flex items-center gap-1"
                      >
                        Sign up here
                        <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </p>
                  </div>
                </Card>
              </div>
            </div>

            {/* Footer Note */}
            <div className="mt-12 text-center fade-in" style={{ animationDelay: '1.5s' }}>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                By signing in, you agree to our{' '}
                <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link>
                {' '}and{' '}
                <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}