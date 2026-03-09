import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { 
  User, 
  Edit2, 
  Save, 
  X, 
  LogOut, 
  Shield, 
  Clock, 
  Camera,
  Mail,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Github,
  Instagram,
  Twitter,
  Upload,
  Check,
  Loader2,
  ChevronRight
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const departments = [
  'Computer Science and Engineering', 
  'Metallurgical and Materials Engineering', 
  'Civil Engineering', 
  'Electrical Engineering', 
  'English', 
  'Physics', 
  'Chemistry', 
  'Mathematics', 
  'Management Studies',
  'Life Sciences',
  'Mass Communication',
  'Korean', 
  'Environmental Science', 
  'Other',
];

const semesters = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];

interface UserData {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  semester: string;
  place: string;
  role: 'STUDENT' | 'ALUMNI' | 'PROFESSOR' | 'CHAIRMAN';
  status: 'pending' | 'approved';
  joinedDate: string;
  photoUrl?: string;
  bio?: string;
  socialLinks?: {
    linkedin?: string;
    github?: string;
    instagram?: string;
    twitter?: string;
    portfolio?: string;
  };
}

import { API_BASE_URL } from '@/config/api';

const Account = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [editData, setEditData] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [pageLoaded, setPageLoaded] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchUserData();
    
    // Page entrance animation
    setPageLoaded(true);
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => {
      document.body.style.overflow = 'auto';
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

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
      
      @keyframes slideInLeft {
        from { transform: translateX(-20px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      
      @keyframes slideInRight {
        from { transform: translateX(20px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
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
      
      .page-enter {
        animation: slideInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      
      .card-enter {
        animation: scaleIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      
      .fade-in {
        animation: fadeIn 0.8s ease-out forwards;
      }
      
      .slide-left {
        animation: slideInLeft 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      
      .slide-right {
        animation: slideInRight 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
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
      
      .gradient-border {
        position: relative;
        border: 2px solid transparent;
        background: linear-gradient(white, white) padding-box,
                    linear-gradient(45deg, #3b82f6, #8b5cf6) border-box;
      }
      
      .dark .gradient-border {
        background: linear-gradient(#1f2937, #1f2937) padding-box,
                    linear-gradient(45deg, #3b82f6, #8b5cf6) border-box;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      if (style.parentNode) {
        style.parentNode.removeChild(style);
      }
    };
  }, []);

  const fetchUserData = async () => {
    setIsLoading(true);
    try {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${API_BASE_URL}/api/users/me`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json',
        }
      });

      if (response.ok) {
        const data = await response.json();
        setUserData(data);
        setEditData(data);
      } else {
        // Fallback to mock data if API fails
        const mockUser: UserData = {
          id: '1',
          name: currentUser.name || 'Ravi Teja',
          email: currentUser.email || 'ravi@example.com',
          phone: currentUser.phone || '9876543210',
          department: currentUser.department || 'Computer Science and Engineering',
          semester: currentUser.semester || '5th',
          place: currentUser.place || 'Hyderabad',
          role: 'CHAIRMAN',
          status: 'approved',
          joinedDate: 'September 2024',
          bio: 'Passionate about technology and community building. Always looking for opportunities to connect and grow.',
          socialLinks: {
            linkedin: 'https://linkedin.com/in/raviteja',
            github: 'https://github.com/raviteja',
            twitter: 'https://twitter.com/raviteja',
          }
        };
        setUserData(mockUser);
        setEditData(mockUser);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
      toast({
        title: 'Error',
        description: 'Failed to load user data',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    if (!editData) return;
    
    setIsSaving(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/users/update`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(editData),
      });

      if (response.ok) {
        setUserData(editData);
        setIsEditing(false);
        toast({
          title: 'Profile Updated',
          description: 'Your profile has been updated successfully!',
          className: 'bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0',
        });
      } else {
        throw new Error('Update failed');
      }
    } catch (error) {
      console.error('Error updating user:', error);
      toast({
        title: 'Update Failed',
        description: 'Failed to update profile. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleImageUpload = async (file: File) => {
    if (!userData) return;
    
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${API_BASE_URL}/api/users/upload-photo`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        const updatedUser = { ...userData, photoUrl: data.photoUrl };
        setUserData(updatedUser);
        setEditData(updatedUser);
        toast({
          title: 'Photo Updated',
          description: 'Profile photo updated successfully!',
        });
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      toast({
        title: 'Upload Failed',
        description: 'Failed to upload image. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setUploadingImage(false);
    }
  };

  const handleLogout = () => {
    // Add exit animation
    if (pageRef.current) {
      pageRef.current.style.animation = 'slideInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) reverse forwards';
    }
    
    toast({
      title: 'Logged Out',
      description: 'You have been successfully logged out.',
      className: 'bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0',
    });
    
    setTimeout(() => {
      localStorage.removeItem('token');
      localStorage.removeItem('currentUser');
      navigate('/', { replace: true });
    }, 800);
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'CHAIRMAN': return 'from-purple-500 to-pink-500';
      case 'PROFESSOR': return 'from-blue-500 to-cyan-500';
      case 'ALUMNI': return 'from-green-500 to-emerald-500';
      default: return 'from-blue-400 to-blue-400';
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
          <div className="relative">
            <div className="w-24 h-24 rounded-full border-4 border-gray-200 dark:border-gray-700 border-t-primary animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <User className="w-12 h-12 text-primary animate-pulse" />
            </div>
          </div>
          <p className="mt-6 text-gray-600 dark:text-gray-300 text-lg font-medium animate-pulse">
            Loading your profile...
          </p>
        </div>
      </Layout>
    );
  }

  if (!userData) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-muted-foreground">No user data found</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div 
        ref={pageRef}
        className={`min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 transition-all duration-1000 ${pageLoaded ? 'page-enter' : 'opacity-0'}`}
      >
        {/* Animated Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl float" 
               style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute top-60 -left-20 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-emerald-500/10 rounded-full blur-3xl float" 
               style={{ animationDelay: '1s' }}></div>
          <div className="absolute -bottom-40 right-1/3 w-72 h-72 bg-gradient-to-r from-pink-500/10 to-rose-500/10 rounded-full blur-3xl float" 
               style={{ animationDelay: '1.5s' }}></div>
        </div>

        {/* Hero Section */}
        <div className="relative py-20 mb-12 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <div 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full backdrop-blur-md bg-white/10 dark:bg-black/10 border border-white/20 dark:border-black/20 shadow-glass mb-8 fade-in"
                style={{ animationDelay: '0.2s' }}
              >
                <User className="w-5 h-5" />
                <span className="text-sm font-medium tracking-wide">YOUR PERSONAL SPACE</span>
              </div>
              
              <h1 
                className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-primary to-gray-900 dark:from-gray-100 dark:via-primary dark:to-gray-100 bg-clip-text text-transparent fade-in"
                style={{ animationDelay: '0.4s' }}
              >
                My Account
              </h1>
              
              <p 
                className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed fade-in"
                style={{ animationDelay: '0.6s' }}
              >
                Manage your profile, update information, and customize your community presence
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-6xl pb-20">
          {/* Profile Header Card */}
          <div className="mb-8">
            <Card className="backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-700/50 shadow-2xl overflow-hidden card-enter">
              <CardHeader className="pb-8">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                  {/* Profile Avatar with Upload */}
                  <div className="relative group">
                    <div className="relative w-32 h-32">
                      <Avatar className="w-full h-full border-4 border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-300">
                        <AvatarImage 
                          src={userData.photoUrl} 
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <AvatarFallback className={`text-3xl font-bold bg-gradient-to-br ${getRoleColor(userData.role)}`}>
                          {getInitials(userData.name)}
                        </AvatarFallback>
                      </Avatar>
                      
                      {isEditing && (
                        <label className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center cursor-pointer backdrop-blur-sm opacity-0 hover:opacity-100 transition-opacity duration-300">
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleImageUpload(file);
                            }}
                          />
                          {uploadingImage ? (
                            <Loader2 className="w-8 h-8 text-white animate-spin" />
                          ) : (
                            <Camera className="w-8 h-8 text-white" />
                          )}
                        </label>
                      )}
                    </div>
                  </div>

                  <div className="flex-1 text-center md:text-left">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                      <div>
                        <CardTitle className="font-heading text-3xl md:text-4xl mb-2">
                          {userData.name}
                        </CardTitle>
                        <div className="flex items-center gap-3 flex-wrap justify-center md:justify-start">
                          <Badge className={`px-4 py-1.5 bg-gradient-to-r ${getRoleColor(userData.role)} text-white border-0 transition-all duration-300 hover:scale-105`}>
                            {userData.role}
                          </Badge>
                          <Badge variant={userData.status === 'approved' ? 'default' : 'secondary'} className="gap-1.5 transition-all duration-300 hover:scale-105">
                            {userData.status === 'approved' ? (
                              <>
                                <Shield className="w-3.5 h-3.5" />
                                Verified Member
                              </>
                            ) : (
                              <>
                                <Clock className="w-3.5 h-3.5" />
                                Pending Approval
                              </>
                            )}
                          </Badge>
                        </div>
                      </div>

                      <button
                        onClick={() => setIsEditing(true)}
                        className={`relative overflow-hidden px-6 py-3 rounded-full transition-all duration-500 hover:scale-105 active:scale-95 ${
                          isEditing 
                            ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg' 
                            : 'bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-white shadow-lg hover:shadow-xl'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {isEditing ? (
                            <>
                              <Save className="w-4 h-4" />
                              <span>Saving Enabled</span>
                            </>
                          ) : (
                            <>
                              <Edit2 className="w-4 h-4" />
                              <span>Edit Profile</span>
                            </>
                          )}
                          <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </div>
                        <div className="absolute inset-0 shimmer-button opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                      </button>
                    </div>

                    <p className="text-gray-500 dark:text-gray-400 flex items-center justify-center md:justify-start gap-2">
                      <Clock className="w-4 h-4" />
                      Member since {userData.joinedDate}
                    </p>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Personal Info */}
            <div className="lg:col-span-2 space-y-8">
              {/* Personal Information Card */}
              <Card className="backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-700/50 shadow-xl slide-left">
                <CardHeader>
                  <CardTitle className="text-2xl font-heading flex items-center gap-3">
                    <div className="w-2 h-8 rounded-full bg-gradient-to-b from-primary to-primary/60"></div>
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          Full Name
                        </Label>
                        {isEditing ? (
                          <Input
                            id="name"
                            value={editData?.name || ''}
                            onChange={(e) => editData && setEditData({ ...editData, name: e.target.value })}
                            className="gradient-border transition-all duration-300 focus:scale-[1.02]"
                          />
                        ) : (
                          <div className="px-4 py-3 rounded-lg bg-gray-50/50 dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:bg-gray-100/50 dark:hover:bg-gray-700/50">
                            {userData.name}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          Email Address
                        </Label>
                        {isEditing ? (
                          <Input
                            id="email"
                            type="email"
                            value={editData?.email || ''}
                            onChange={(e) => editData && setEditData({ ...editData, email: e.target.value })}
                            className="gradient-border transition-all duration-300 focus:scale-[1.02]"
                          />
                        ) : (
                          <div className="px-4 py-3 rounded-lg bg-gray-50/50 dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:bg-gray-100/50 dark:hover:bg-gray-700/50">
                            {userData.email}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone" className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          Mobile Number
                        </Label>
                        {isEditing ? (
                          <Input
                            id="phone"
                            value={editData?.phone || ''}
                            onChange={(e) => editData && setEditData({ ...editData, phone: e.target.value })}
                            className="gradient-border transition-all duration-300 focus:scale-[1.02]"
                          />
                        ) : (
                          <div className="px-4 py-3 rounded-lg bg-gray-50/50 dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:bg-gray-100/50 dark:hover:bg-gray-700/50">
                            +91 {userData.phone}
                          </div>
                        )}
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Contact your administrator to change this number
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="department">Department</Label>
                        {isEditing ? (
                          <Select 
                            value={editData?.department} 
                            onValueChange={(value) => editData && setEditData({ ...editData, department: value })}
                          >
                            <SelectTrigger className="gradient-border transition-all duration-300 focus:scale-[1.02]">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {departments.map((dept) => (
                                <SelectItem key={dept} value={dept} className="cursor-pointer transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-800">
                                  {dept}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : (
                          <div className="px-4 py-3 rounded-lg bg-gray-50/50 dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:bg-gray-100/50 dark:hover:bg-gray-700/50">
                            {userData.department}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="semester">Semester</Label>
                        {isEditing ? (
                          <Select 
                            value={editData?.semester} 
                            onValueChange={(value) => editData && setEditData({ ...editData, semester: value })}
                          >
                            <SelectTrigger className="gradient-border transition-all duration-300 focus:scale-[1.02]">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {semesters.map((sem) => (
                                <SelectItem key={sem} value={sem} className="cursor-pointer transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-800">
                                  {sem} Semester
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : (
                          <div className="px-4 py-3 rounded-lg bg-gray-50/50 dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:bg-gray-100/50 dark:hover:bg-gray-700/50">
                            {userData.semester} Semester
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="place" className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          Hometown
                        </Label>
                        {isEditing ? (
                          <Input
                            id="place"
                            value={editData?.place || ''}
                            onChange={(e) => editData && setEditData({ ...editData, place: e.target.value })}
                            className="gradient-border transition-all duration-300 focus:scale-[1.02]"
                          />
                        ) : (
                          <div className="px-4 py-3 rounded-lg bg-gray-50/50 dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:bg-gray-100/50 dark:hover:bg-gray-700/50">
                            {userData.place}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bio Section */}
                  <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <Label htmlFor="bio" className="text-lg font-medium mb-3 block">Bio</Label>
                    {isEditing ? (
                      <Textarea
                        id="bio"
                        value={editData?.bio || ''}
                        onChange={(e) => editData && setEditData({ ...editData, bio: e.target.value })}
                        placeholder="Tell us about yourself..."
                        className="gradient-border min-h-[120px] transition-all duration-300 focus:scale-[1.02]"
                      />
                    ) : (
                      <div className="px-4 py-3 rounded-lg bg-gray-50/50 dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:bg-gray-100/50 dark:hover:bg-gray-700/50">
                        {userData.bio || 'No bio added yet.'}
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  {isEditing && (
                    <div className="flex gap-3 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                      <Button
                        variant="outline"
                        onClick={() => { 
                          setIsEditing(false); 
                          setEditData(userData); 
                        }}
                        className="flex-1 py-3 rounded-lg border-2 transition-all duration-300 hover:scale-[1.02] active:scale-95"
                      >
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </Button>
                      <Button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="flex-1 py-3 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 pulse-glow"
                      >
                        {isSaving ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save className="w-4 h-4 mr-2" />
                            Save Changes
                          </>
                        )}
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Social Links Card */}
              <Card className="backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-700/50 shadow-xl slide-left"
                    style={{ animationDelay: '0.2s' }}>
                <CardHeader>
                  <CardTitle className="text-2xl font-heading flex items-center gap-3">
                    <div className="w-2 h-8 rounded-full bg-gradient-to-b from-blue-500 to-cyan-500"></div>
                    Social Links
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { icon: Linkedin, label: 'LinkedIn', key: 'linkedin' },
                      { icon: Github, label: 'GitHub', key: 'github' },
                      { icon: Instagram, label: 'Instagram', key: 'instagram' },
                      { icon: Twitter, label: 'Twitter', key: 'twitter' },
                      { icon: Globe, label: 'Portfolio', key: 'portfolio' },
                    ].map((social) => {
                      const Icon = social.icon;
                      const currentValue = editData?.socialLinks?.[social.key as keyof typeof editData.socialLinks] || '';
                      
                      return (
                        <div key={social.key} className="space-y-2">
                          <Label className="flex items-center gap-2">
                            <Icon className="w-4 h-4" />
                            {social.label}
                          </Label>
                          {isEditing ? (
                            <Input
                              value={currentValue}
                              onChange={(e) => {
                                if (!editData) return;
                                const newSocialLinks = {
                                  ...editData.socialLinks,
                                  [social.key]: e.target.value
                                };
                                setEditData({ ...editData, socialLinks: newSocialLinks });
                              }}
                              placeholder={`Your ${social.label} URL`}
                              className="gradient-border transition-all duration-300 focus:scale-[1.02]"
                            />
                          ) : (
                            <div className="px-4 py-3 rounded-lg bg-gray-50/50 dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:bg-gray-100/50 dark:hover:bg-gray-700/50 truncate">
                              {currentValue || `No ${social.label} link`}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Stats & Actions */}
            <div className="space-y-8">
              {/* Account Stats Card */}
              <Card className="backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-700/50 shadow-xl slide-right">
                <CardHeader>
                  <CardTitle className="text-2xl font-heading flex items-center gap-3">
                    <div className="w-2 h-8 rounded-full bg-gradient-to-b from-purple-500 to-pink-500"></div>
                    Account Stats
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-primary/5 to-primary/10 transition-all duration-300 hover:scale-[1.02]">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Member Since</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">{userData.joinedDate}</p>
                      </div>
                      <Clock className="w-8 h-8 text-primary/40" />
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-blue-500/5 to-cyan-500/10 transition-all duration-300 hover:scale-[1.02]">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Account Status</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white capitalize">{userData.status}</p>
                      </div>
                      <Shield className="w-8 h-8 text-blue-500/40" />
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-green-500/5 to-emerald-500/10 transition-all duration-300 hover:scale-[1.02]">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">User Role</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">{userData.role}</p>
                      </div>
                      <User className="w-8 h-8 text-green-500/40" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions Card */}
              <Card className="backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-700/50 shadow-xl slide-right"
                    style={{ animationDelay: '0.2s' }}>
                <CardHeader>
                  <CardTitle className="text-2xl font-heading flex items-center gap-3">
                    <div className="w-2 h-8 rounded-full bg-gradient-to-b from-orange-500 to-red-500"></div>
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className={`w-full flex items-center justify-between p-4 rounded-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
                      isEditing 
                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg' 
                        : 'bg-gray-50/50 dark:bg-gray-800/50 hover:bg-gray-100/50 dark:hover:bg-gray-700/50 border border-gray-200/50 dark:border-gray-700/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Edit2 className="w-5 h-5" />
                      <span className="font-medium">{isEditing ? 'Editing Mode' : 'Edit Profile'}</span>
                    </div>
                    {isEditing ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <ChevronRight className="w-5 h-5" />
                    )}
                  </button>

                  <button
                    onClick={() => {
                      const fileInput = document.createElement('input');
                      fileInput.type = 'file';
                      fileInput.accept = 'image/*';
                      fileInput.onchange = (e) => {
                        const file = (e.target as HTMLInputElement).files?.[0];
                        if (file) handleImageUpload(file);
                      };
                      fileInput.click();
                    }}
                    className="w-full flex items-center justify-between p-4 rounded-lg bg-gray-50/50 dark:bg-gray-800/50 hover:bg-gray-100/50 dark:hover:bg-gray-700/50 border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:scale-[1.02] active:scale-95"
                  >
                    <div className="flex items-center gap-3">
                      <Upload className="w-5 h-5" />
                      <span className="font-medium">Upload Photo</span>
                    </div>
                    {uploadingImage ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <ChevronRight className="w-5 h-5" />
                    )}
                  </button>

                  <Separator className="my-2" />

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-red-500/10 to-orange-500/10 hover:from-red-500/20 hover:to-orange-500/20 text-red-500 dark:text-red-400 border border-red-500/20 dark:border-red-500/30 transition-all duration-300 hover:scale-[1.02] active:scale-95 group"
                  >
                    <div className="flex items-center gap-3">
                      <LogOut className="w-5 h-5" />
                      <span className="font-medium">Logout</span>
                    </div>
                    <LogOut className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </CardContent>
              </Card>

              {/* Download Data Card */}
              <Card className="backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border border-gray-200/50 dark:border-gray-700/50 shadow-xl slide-right"
                    style={{ animationDelay: '0.4s' }}>
                <CardHeader>
                  <CardTitle className="text-xl font-heading">Export Data</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Download your personal data in JSON format
                  </p>
                  <button
                    onClick={() => {
                      const dataStr = JSON.stringify(userData, null, 2);
                      const dataUri = `data:application/json;charset=utf-8,${encodeURIComponent(dataStr)}`;
                      const exportFileDefaultName = `user-data-${userData.name}.json`;
                      
                      const linkElement = document.createElement('a');
                      linkElement.setAttribute('href', dataUri);
                      linkElement.setAttribute('download', exportFileDefaultName);
                      linkElement.click();
                    }}
                    className="w-full py-3 rounded-lg bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 hover:border-primary/30 text-primary font-medium transition-all duration-300 hover:scale-[1.02] active:scale-95 group"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Download className="w-4 h-4" />
                      <span>Download My Data</span>
                    </div>
                  </button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Account;

// Add missing Download icon
const Download = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);