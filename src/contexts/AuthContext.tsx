import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { API_BASE_URL } from '@/config/api';

// Extended User interface with all required properties
export interface User {
  id: string;
  userId?: string;
  name: string;
  email: string;
  phone: string;
  userType: 'STUDENT' | 'ALUMNI' | 'PROFESSOR';
  userName: string;
  photoUrl?: string;
  department?: string;
  isAdmin?: boolean;
  
  // Additional profile fields
  preferredName?: string;
  address?: {
    state?: string;
    district?: string;
    city?: string;
    pincode?: string;
  };
  
  // Student-specific fields
  rollNo?: string;
  course?: string;
  skills?: string;
  studentAchievements?: string;
  
  // Alumni-specific fields
  graduatedYear?: string;
  currentStatus?: string;
  currentCompany?: string;
  alumniAchievements?: string;
  currentLocation?: string;
  
  // Professor-specific fields
  designation?: string;
  specialization?: string;
  qualification?: string;
  experience?: string;
  researchInterests?: string;
  
  // Social links
  socialLinks?: {
    instagram?: string;
    linkedIn?: string;
    x?: string;
    github?: string;
  };
  
  // Additional info
  description?: string;
  
  // Account metadata
  createdAt?: string;
  status?: 'ACTIVE' | 'PENDING' | 'INACTIVE';
}

interface AuthContextType {
  user: User | null;
  login: (userId: string, password: string) => Promise<boolean>;
  logout: () => void;
  signup: (userData: any, profilePhoto?: File | null) => Promise<boolean>;
  checkUsernameAvailability: (username: string) => Promise<boolean>;
  updateProfile: (formData: FormData) => Promise<boolean>;
  fetchUserProfile: () => Promise<void>;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const checkUsernameAvailability = async (username: string): Promise<boolean> => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/check-username?username=${encodeURIComponent(username)}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'ngrok-skip-browser-warning': 'true'
        }
      });

      const text = await response.text();
      const contentType = response.headers.get('content-type') || '';

      if (!response.ok || !contentType.includes('application/json')) {
        console.error('Unexpected response:', response.status, contentType, text);
        return false;
      }

      const data = JSON.parse(text);
      return data.available === true;
    } catch (err) {
      console.error('Error checking username:', err);
      return false;
    }
  };

  const login = async (userId: string, password: string): Promise<boolean> => {
    try {
      if (userId === 'admin' && password === 'admin123') {
        const adminUser: User = {
          id: 'admin-001',
          userId: 'admin',
          name: 'Admin',
          email: 'admin@cujtelugu.com',
          phone: '9999999999',
          userType: 'PROFESSOR',
          userName: 'admin',
          isAdmin: true,
          status: 'ACTIVE',
          createdAt: new Date().toISOString()
        };
        setUser(adminUser);
        localStorage.setItem('currentUser', JSON.stringify(adminUser));
        toast.success('Welcome back, Admin!');
        return true;
      }

      const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const foundUser = users.find((u: any) => u.userId === userId && u.password === password);

      if (foundUser) {
        const { password: _, ...userWithoutPassword } = foundUser;
        setUser(userWithoutPassword);
        localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
        toast.success(`Welcome back, ${foundUser.name}!`);
        return true;
      }

      toast.error('Invalid credentials');
      return false;
    } catch (error) {
      console.error('❌ Login error:', error);
      toast.error('Login failed. Please try again.');
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
    toast.success('Logged out successfully');
    navigate('/');
  };

  const validateUserData = (userData: any): string[] => {
    const errors: string[] = [];

    // Step 1 - Personal Information (All mandatory)
    if (!userData.userName?.trim()) errors.push('Username is required');
    if (!userData.name?.trim()) errors.push('Full name is required');
    if (!userData.email?.trim()) errors.push('Email is required');
    if (!userData.phone?.trim()) errors.push('Phone number is required');
    if (!userData.password?.trim()) errors.push('Password is required');
    if (!userData.preferredName?.trim()) errors.push('Preferred name is required');
    if (!userData.department?.trim()) errors.push('Department is required');
    if (!userData.role?.trim()) errors.push('Please select your academic status');

    // Address fields (All mandatory)
    if (!userData.state?.trim()) errors.push('State is required');
    if (!userData.district?.trim()) errors.push('District is required');
    if (!userData.city?.trim()) errors.push('City/Village is required');
    if (!userData.pincode?.trim()) errors.push('Pincode is required');

    // Email validation
    if (userData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userData.email)) {
      errors.push('Please enter a valid email address');
    }
    
    // Phone validation
    if (userData.phone && !/^[6-9]\d{9}$/.test(userData.phone)) {
      errors.push('Please enter a valid Indian mobile number starting with 6-9');
    }
    
    // Password validation
    if (userData.password && userData.password.length < 6) {
      errors.push('Password must be at least 6 characters');
    }
    
    // Username validation
    if (userData.userName && !/^[a-zA-Z0-9_]+$/.test(userData.userName)) {
      errors.push('Username can only contain letters, numbers, and underscores');
    }
    
    if (userData.userName && userData.userName.length < 3) {
      errors.push('Username must be at least 3 characters');
    }

    // Pincode validation
    if (userData.pincode && !/^\d{6}$/.test(userData.pincode)) {
      errors.push('Pincode must be 6 digits');
    }

    // Step 2 - Role-specific fields (All mandatory)
    if (userData.role === 'STUDENT') {
      if (!userData.rollNo?.trim()) errors.push('Roll number is required for students');
      if (!userData.course?.trim()) errors.push('Course is required for students');
      if (!userData.skills?.trim()) errors.push('Skills are required for students');
      if (!userData.studentAchievements?.trim()) errors.push('Student achievements are required');
    } else if (userData.role === 'PROFESSOR') {
      if (!userData.designation?.trim()) errors.push('Designation is required for professors');
      if (!userData.qualification?.trim()) errors.push('Qualification is required for professors');
      if (!userData.specialization?.trim()) errors.push('Specialization is required for professors');
      if (!userData.experience?.trim()) errors.push('Experience is required for professors');
      if (!userData.researchInterests?.trim()) errors.push('Research interests are required for professors');
    } else if (userData.role === 'ALUMNI') {
      if (!userData.graduatedYear) errors.push('Graduation year is required for alumni');
      if (!userData.currentStatus?.trim()) errors.push('Current status is required for alumni');
      if (!userData.currentCompany?.trim()) errors.push('Current company is required for alumni');
      if (!userData.alumniAchievements?.trim()) errors.push('Alumni achievements are required');
      if (!userData.currentLocation?.trim()) errors.push('Current location is required for alumni');
      
      // Validate graduation year
      if (userData.graduatedYear) {
        const year = parseInt(userData.graduatedYear);
        if (isNaN(year) || year < 2000 || year > new Date().getFullYear()) {
          errors.push('Please enter a valid graduation year');
        }
      }
    }

    return errors;
  };

  const signup = async (userData: any, profilePhoto?: File | null): Promise<boolean> => {
    try {
      const validationErrors = validateUserData(userData);
      if (validationErrors.length > 0) {
        const errorMessage = validationErrors.length === 1 
          ? validationErrors[0] 
          : `Please fix the following: ${validationErrors.join(', ')}`;
        toast.error(errorMessage);
        return false;
      }

      const formData = new FormData();

      const userDataObject = {
        userName: userData.userName,
        name: userData.name,
        preferredName: userData.preferredName,
        email: userData.email,
        phone: userData.phone,
        password: userData.password,
        role: userData.role || 'STUDENT',
        department: userData.department,
        
        address: {
          state: userData.state,
          district: userData.district,
          city: userData.city,
          pincode: userData.pincode
        },
        
        socialLinks: {
          linkedin: '',
          github: '',
          instagram: '',
          twitter: '',
          facebook: '',
          portfolio: '',
          youtube: ''
        },
        
        bio: userData.description || '',
        approved: false
      };

      if (userData.role === 'STUDENT') {
        Object.assign(userDataObject, {
          rollNo: userData.rollNo,
          course: userData.course,
          skills: userData.skills,
          achievements: userData.studentAchievements || userData.skills
        });
      } else if (userData.role === 'PROFESSOR') {
        Object.assign(userDataObject, {
          designation: userData.designation,
          qualifications: userData.qualification,
          specialization: userData.specialization,
          experience: userData.experience,
          researchInterests: userData.researchInterests
        });
      } else if (userData.role === 'ALUMNI') {
        Object.assign(userDataObject, {
          graduationYear: parseInt(userData.graduatedYear) || new Date().getFullYear(),
          currentStatus: userData.currentStatus,
          currentCompany: userData.currentCompany,
          currentLocation: userData.currentLocation,
          achievements: userData.alumniAchievements
        });
      }

      formData.append('userData', JSON.stringify(userDataObject));

      if (profilePhoto) {
        formData.append('file', profilePhoto);
      }

      console.log('📤 Sending multipart form data...');

      const response = await fetch(`${API_BASE_URL}/api/users/register`, {
        method: 'POST',
        body: formData
      });

      const responseText = await response.text();
      let data;
      
      try {
        data = JSON.parse(responseText);
      } catch (e) {
        console.error('❌ Failed to parse response as JSON:', responseText);
        toast.error('Server returned an invalid response');
        return false;
      }

      if (!response.ok) {
        console.error('❌ Backend error response:', data);
        
        if (data.errors) {
          const errorMessages = Object.entries(data.errors).map(([field, message]) => {
            const fieldLabels: { [key: string]: string } = {
              phone: 'Phone number',
              email: 'Email address',
              userName: 'Username',
              name: 'Full name'
            };
            const fieldLabel = fieldLabels[field] || field;
            return `${fieldLabel}: ${message}`;
          });
          
          toast.error(`Please check your information: ${errorMessages.join(', ')}`);
        } else if (data.message?.includes('already exists') || data.message?.includes('already taken')) {
          if (data.message.includes('userName')) {
            toast.error('This username is already taken. Please choose a different one.');
          } else if (data.message.includes('email')) {
            toast.error('This email address is already registered.');
          } else if (data.message.includes('phone')) {
            toast.error('This phone number is already registered.');
          } else {
            toast.error(data.message);
          }
        } else {
          toast.error(data.message || "Registration failed. Please check your information and try again.");
        }
        return false;
      }

      console.log('✅ Registration successful:', data);
      toast.success("🎉 Registration successful! Please wait for admin approval.");
      
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      users.push({
        id: data.id || Date.now().toString(),
        userId: data.userName,
        name: data.name,
        email: data.email,
        phone: data.phone,
        userType: data.role,
        userName: data.userName,
        password: userData.password,
        status: 'PENDING',
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('registeredUsers', JSON.stringify(users));
      
      return true;
    } catch (error) {
      console.error("❌ Signup Error:", error);
      
      if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
        toast.error("🌐 Network error: Cannot connect to server. Please check your internet connection and try again.");
      } else {
        toast.error("❌ Something went wrong. Please try again in a few moments.");
      }
      return false;
    }
  };

  const updateProfile = async (formData: FormData): Promise<boolean> => {
    try {
      if (!user) {
        toast.error('Please log in to update your profile');
        return false;
      }

      console.log('📤 Updating profile...');

      const response = await fetch(`${API_BASE_URL}/api/users/${user.id}/profile`, {
        method: 'PUT',
        body: formData
      });

      const responseText = await response.text();
      let data;
      
      try {
        data = JSON.parse(responseText);
      } catch (e) {
        console.error('❌ Failed to parse response as JSON:', responseText);
        toast.error('Server returned an invalid response');
        return false;
      }

      if (!response.ok) {
        console.error('❌ Profile update error:', data);
        toast.error(data.message || 'Failed to update profile');
        return false;
      }

      console.log('✅ Profile updated successfully:', data);
      
      // Update user in context and localStorage
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      
      return true;
    } catch (error) {
      console.error('❌ Profile update error:', error);
      
      if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
        toast.error('Network error: Cannot connect to server');
      } else {
        toast.error('Failed to update profile. Please try again.');
      }
      return false;
    }
  };

  const fetchUserProfile = async (): Promise<void> => {
    try {
      if (!user) return;

      console.log('📥 Fetching user profile...');

      const response = await fetch(`${API_BASE_URL}/api/users/${user.id}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'ngrok-skip-browser-warning': 'true'
        }
      });

      if (!response.ok) {
        console.error('Failed to fetch profile:', response.status);
        return;
      }

      const data = await response.json();
      console.log('✅ Profile fetched successfully:', data);
      
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    } catch (error) {
      console.error('❌ Error fetching profile:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        signup,
        checkUsernameAvailability,
        updateProfile,
        fetchUserProfile,
        isAuthenticated: !!user,
        isAdmin: user?.isAdmin || false,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};