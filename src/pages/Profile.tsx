import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Mail, 
  Phone, 
  MapPin, 
  User, 
  GraduationCap, 
  Edit, 
  Globe, 
  Instagram, 
  Linkedin, 
  Github, 
  Twitter,
  Save,
  X,
  Briefcase,
  Calendar,
  BookOpen,
  Building
} from 'lucide-react';
import { toast } from 'sonner';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// Add these arrays for dropdowns (similar to SignUp)
const indianStates = [
  'Andhra Pradesh', 'Telangana', 'Karnataka', 'Tamil Nadu', 'Kerala',
  'Maharashtra', 'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'Bihar',
  'West Bengal', 'Jharkhand', 'Odisha', 'Chhattisgarh', 'Madhya Pradesh',
];

const departments = [
  'Computer Science and Engineering', 'Metallurgical and Materials Engineering',
  'Civil Engineering', 'Electrical Engineering', 'English', 'Physics',
  'Chemistry', 'Mathematics', 'Management Studies', 'Life Sciences',
  'Mass Communication', 'Korean', 'Environmental Science', 'Other',
];

const qualifications = [
  'Ph.D', 'M.Tech', 'M.Sc', 'M.A', 'B.Tech', 'B.Sc', 'B.A', 'M.Phil', 
  'Post Doctorate', 'Other'
];

// Define types for the social links class
interface SocialLinks {
  instagram?: string;
  linkedIn?: string;
  x?: string;
  github?: string;
}

interface Address {
  state?: string;
  district?: string;
  city?: string;
  pincode?: string;
}

export default function Profile() {
  const { user, updateProfile, fetchUserProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);
  const [profileData, setProfileData] = useState({
    // Basic Info
    name: '',
    preferredName: '',
    email: '',
    phone: '',
    
    // Address - as an object
    address: {
      state: '',
      district: '',
      city: '',
      pincode: '',
    } as Address,
    
    // Academic
    userType: '',
    department: '',
    rollNo: '',
    course: '',
    currentYear: '',
    graduatedYear: '',
    currentStatus: '',
    designation: '',
    specialization: '',
    qualification: '',
    
    // Social Links - as an object
    socialLinks: {
      instagram: '',
      linkedIn: '',
      x: '',
      github: '',
    } as SocialLinks,
    
    // Additional
    skills: '',
    description: '',
  });

  useEffect(() => {
    if (user) {
      // Initialize profile data from user context
      setProfileData({
        name: user.name || '',
        preferredName: user.preferredName || '',
        email: user.email || '',
        phone: user.phone || '',
        address: {
          state: user.address?.state || '',
          district: user.address?.district || '',
          city: user.address?.city || '',
          pincode: user.address?.pincode || '',
        },
        userType: user.userType || '',
        department: user.department || '',
        rollNo: user.rollNo || '',
        course: user.course || '',
        currentYear: user.currentYear || '',
        graduatedYear: user.graduatedYear || '',
        currentStatus: user.currentStatus || '',
        designation: user.designation || '',
        specialization: user.specialization || '',
        qualification: user.qualification || '',
        socialLinks: {
          instagram: user.socialLinks?.instagram || '',
          linkedIn: user.socialLinks?.linkedIn || '',
          x: user.socialLinks?.x || '',
          github: user.socialLinks?.github || '',
        },
        skills: user.skills || '',
        description: user.description || '',
      });
    }
  }, [user]);

  const handleFieldChange = (field: string, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddressChange = (field: keyof Address, value: string) => {
    setProfileData(prev => ({
      ...prev,
      address: {
        ...prev.address,
        [field]: value
      }
    }));
  };

  const handleSocialLinksChange = (field: keyof SocialLinks, value: string) => {
    setProfileData(prev => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [field]: value
      }
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }
      if (!file.type.match('image/(jpeg|jpg|png)') && file.type !== 'application/pdf') {
        toast.error('Only JPEG, PNG, and PDF files are allowed');
        return;
      }
      setProfilePhoto(file);
    }
  };

  const validateForm = () => {
    const errors = [];
    
    if (!profileData.name.trim()) errors.push('Name is required');
    if (!profileData.email.trim()) errors.push('Email is required');
    if (!profileData.phone.trim()) errors.push('Phone is required');
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(profileData.email)) {
      errors.push('Please enter a valid email address');
    }
    
    // Indian phone number validation
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(profileData.phone.replace(/\D/g, ''))) {
      errors.push('Please enter a valid Indian mobile number');
    }
    
    // Validate social media URLs if provided
    const socialFields = Object.entries(profileData.socialLinks) as [keyof SocialLinks, string][];
    socialFields.forEach(([field, url]) => {
      if (url && !/^https?:\/\/.+\..+/.test(url)) {
        errors.push(`Please enter a valid URL for ${field}`);
      }
    });
    
    return errors;
  };

  const formatUsernameForSocial = (url: string, platform: keyof SocialLinks): string => {
    if (!url) return '';
    
    // Remove trailing slash and get the last part
    const cleanUrl = url.replace(/\/$/, '');
    const parts = cleanUrl.split('/');
    const username = parts[parts.length - 1];
    
    // For LinkedIn, get the username after "in/"
    if (platform === 'linkedIn' && url.includes('linkedin.com/in/')) {
      const match = url.match(/linkedin\.com\/in\/([^\/?]+)/);
      return match ? match[1] : username;
    }
    
    return username || '';
  };

  const handleSubmit = async () => {
    const errors = validateForm();
    if (errors.length > 0) {
      errors.forEach(error => toast.error(error));
      return;
    }

    setIsLoading(true);
    try {
      // Prepare form data for multipart/form-data
      const formData = new FormData();
      
      // Create the profile object with nested address and socialLinks
      const profileJson = {
        name: profileData.name,
        preferredName: profileData.preferredName,
        email: profileData.email,
        phone: profileData.phone.replace(/\D/g, ''), // Clean phone number
        
        // Address as nested object
        address: {
          state: profileData.address.state,
          district: profileData.address.district,
          city: profileData.address.city,
          pincode: profileData.address.pincode?.replace(/\D/g, ''), // Clean pincode
        },
        
        // Academic info
        userType: profileData.userType,
        department: profileData.department,
        rollNo: profileData.rollNo,
        course: profileData.course,
        currentYear: profileData.currentYear,
        graduatedYear: profileData.graduatedYear,
        currentStatus: profileData.currentStatus,
        designation: profileData.designation,
        specialization: profileData.specialization,
        qualification: profileData.qualification,
        
        // Social links as nested object
        socialLinks: {
          instagram: profileData.socialLinks.instagram,
          linkedIn: profileData.socialLinks.linkedIn,
          x: profileData.socialLinks.x,
          github: profileData.socialLinks.github,
        },
        
        // Additional info
        skills: profileData.skills,
        description: profileData.description,
      };
      
      formData.append('profile', JSON.stringify(profileJson));
      
      // Add profile photo if selected
      if (profilePhoto) {
        formData.append('profilePhoto', profilePhoto);
      }

      const success = await updateProfile(formData);
      
      if (success) {
        setIsEditing(false);
        toast.success('Profile updated successfully!');
        // Refresh user data
        fetchUserProfile();
      }
    } catch (error) {
      console.error('Profile update error:', error);
      toast.error('Failed to update profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!user) {
    return null;
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  // Render fields based on user type
  const renderUserTypeFields = () => {
    switch (user.userType) {
      case 'STUDENT':
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="rollNo" className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Roll Number
              </Label>
              <Input
                id="rollNo"
                value={profileData.rollNo}
                onChange={(e) => handleFieldChange('rollNo', e.target.value.replace(/\D/g, ''))}
                disabled={!isEditing}
                placeholder="Enter roll number"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="course">Course</Label>
              <Input
                id="course"
                value={profileData.course}
                onChange={(e) => handleFieldChange('course', e.target.value)}
                disabled={!isEditing}
                placeholder="e.g., B-Tech, Integrated Bsc-Msc"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currentYear">Current Year</Label>
              <Select 
                value={profileData.currentYear} 
                onValueChange={(value) => handleFieldChange('currentYear', value)}
                disabled={!isEditing}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select year" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5].map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}st Year
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </>
        );

      case 'ALUMNI':
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="graduatedYear" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Graduation Year
              </Label>
              <Input
                id="graduatedYear"
                type="number"
                value={profileData.graduatedYear}
                onChange={(e) => handleFieldChange('graduatedYear', e.target.value)}
                disabled={!isEditing}
                placeholder="e.g., 2023"
                min="2000"
                max={new Date().getFullYear()}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currentStatus" className="flex items-center gap-2">
                <Briefcase className="h-4 w-4" />
                Current Status
              </Label>
              <Input
                id="currentStatus"
                value={profileData.currentStatus}
                onChange={(e) => handleFieldChange('currentStatus', e.target.value)}
                disabled={!isEditing}
                placeholder="e.g., Software Engineer, Pursuing Masters"
              />
            </div>
          </>
        );

      case 'PROFESSOR':
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="designation">Designation</Label>
              <Select 
                value={profileData.designation} 
                onValueChange={(value) => handleFieldChange('designation', value)}
                disabled={!isEditing}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select designation" />
                </SelectTrigger>
                <SelectContent>
                  {['Professor', 'Associate Professor', 'Assistant Professor', 'Guest Faculty', 'Visiting Professor'].map((desig) => (
                    <SelectItem key={desig} value={desig}>
                      {desig}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="specialization">Specialization</Label>
              <Input
                id="specialization"
                value={profileData.specialization}
                onChange={(e) => handleFieldChange('specialization', e.target.value)}
                disabled={!isEditing}
                placeholder="Your specialization area"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="qualification">Qualification</Label>
              <Select 
                value={profileData.qualification} 
                onValueChange={(value) => handleFieldChange('qualification', value)}
                disabled={!isEditing}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select qualification" />
                </SelectTrigger>
                <SelectContent>
                  {qualifications.map((qual) => (
                    <SelectItem key={qual} value={qual}>
                      {qual}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <Card className="p-8 animate-scale-in">
          <div className="flex flex-col md:flex-row md:items-start md:space-x-8">
            {/* Profile Photo */}
            <div className="flex-shrink-0 mb-6 md:mb-0">
              <div className="h-32 w-32 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-4xl font-bold mx-auto md:mx-0 relative">
                {getInitials(profileData.name)}
                {isEditing && (
                  <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <Label htmlFor="profile-photo" className="cursor-pointer text-white text-sm">
                      Change Photo
                    </Label>
                    <Input
                      id="profile-photo"
                      type="file"
                      accept=".jpg,.jpeg,.png"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </div>
                )}
              </div>
              {profilePhoto && (
                <p className="text-xs text-muted-foreground mt-2 text-center">
                  Selected: {profilePhoto.name}
                </p>
              )}
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold mb-2">
                    {isEditing ? (
                      <Input
                        value={profileData.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        className="text-3xl font-bold"
                        placeholder="Full Name"
                      />
                    ) : (
                      profileData.name
                    )}
                  </h1>
                  <div className="flex items-center gap-2">
                    <p className="text-muted-foreground">@{user.userId}</p>
                    {profileData.preferredName && (
                      <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded-full">
                        {profileData.preferredName}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  {isEditing ? (
                    <>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setIsEditing(false);
                          // Reset form data from user
                          setProfileData({
                            name: user.name || '',
                            preferredName: user.preferredName || '',
                            email: user.email || '',
                            phone: user.phone || '',
                            address: {
                              state: user.address?.state || '',
                              district: user.address?.district || '',
                              city: user.address?.city || '',
                              pincode: user.address?.pincode || '',
                            },
                            userType: user.userType || '',
                            department: user.department || '',
                            rollNo: user.rollNo || '',
                            course: user.course || '',
                            currentYear: user.currentYear || '',
                            graduatedYear: user.graduatedYear || '',
                            currentStatus: user.currentStatus || '',
                            designation: user.designation || '',
                            specialization: user.specialization || '',
                            qualification: user.qualification || '',
                            socialLinks: {
                              instagram: user.socialLinks?.instagram || '',
                              linkedIn: user.socialLinks?.linkedIn || '',
                              x: user.socialLinks?.x || '',
                              github: user.socialLinks?.github || '',
                            },
                            skills: user.skills || '',
                            description: user.description || '',
                          });
                          setProfilePhoto(null);
                        }}
                        disabled={isLoading}
                      >
                        <X className="h-4 w-4 mr-2" />
                        Cancel
                      </Button>
                      <Button 
                        size="sm"
                        onClick={handleSubmit}
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4 mr-2" />
                            Save Changes
                          </>
                        )}
                      </Button>
                    </>
                  ) : (
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setIsEditing(true)}
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Basic Information
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="preferredName">Preferred Name</Label>
                      <Input
                        id="preferredName"
                        value={profileData.preferredName}
                        onChange={(e) => handleFieldChange('preferredName', e.target.value)}
                        disabled={!isEditing}
                        placeholder="How you'd like to be addressed"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        disabled={!isEditing}
                        placeholder="your.email@example.com"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <div className="flex">
                        <div className="flex items-center px-3 border border-r-0 rounded-l-md bg-muted text-sm">
                          +91
                        </div>
                        <Input
                          id="phone"
                          value={profileData.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                          disabled={!isEditing}
                          placeholder="10-digit mobile number"
                          className="rounded-l-none"
                          maxLength={10}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Academic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <GraduationCap className="h-5 w-5" />
                    Academic Information
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="userType">User Type</Label>
                      <Input
                        id="userType"
                        value={profileData.userType}
                        disabled
                        className="capitalize"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="department">Department</Label>
                      <Select 
                        value={profileData.department} 
                        onValueChange={(value) => handleFieldChange('department', value)}
                        disabled={!isEditing}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          {departments.map((dept) => (
                            <SelectItem key={dept} value={dept}>
                              {dept}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    {renderUserTypeFields()}
                  </div>
                </div>

                {/* Address Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Address Information
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <Select 
                        value={profileData.address.state} 
                        onValueChange={(value) => handleAddressChange('state', value)}
                        disabled={!isEditing}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select state" />
                        </SelectTrigger>
                        <SelectContent>
                          {indianStates.map((state) => (
                            <SelectItem key={state} value={state}>
                              {state}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="district">District</Label>
                      <Input
                        id="district"
                        value={profileData.address.district}
                        onChange={(e) => handleAddressChange('district', e.target.value)}
                        disabled={!isEditing}
                        placeholder="Enter district"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="city">City/Village</Label>
                      <Input
                        id="city"
                        value={profileData.address.city}
                        onChange={(e) => handleAddressChange('city', e.target.value)}
                        disabled={!isEditing}
                        placeholder="Enter city or village"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="pincode">Pincode</Label>
                      <Input
                        id="pincode"
                        value={profileData.address.pincode}
                        onChange={(e) => handleAddressChange('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                        disabled={!isEditing}
                        placeholder="6-digit pincode"
                        maxLength={6}
                      />
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    Social Links
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Add your social media profiles (all optional)
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="instagram" className="flex items-center gap-2">
                        <Instagram className="h-4 w-4 text-pink-500" />
                        Instagram
                      </Label>
                      <Input
                        id="instagram"
                        type="url"
                        value={profileData.socialLinks.instagram}
                        onChange={(e) => handleSocialLinksChange('instagram', e.target.value)}
                        disabled={!isEditing}
                        placeholder="https://instagram.com/username"
                      />
                      {!isEditing && profileData.socialLinks.instagram && (
                        <p className="text-xs text-muted-foreground">
                          Username: {formatUsernameForSocial(profileData.socialLinks.instagram, 'instagram')}
                        </p>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="linkedIn" className="flex items-center gap-2">
                        <Linkedin className="h-4 w-4 text-blue-600" />
                        LinkedIn
                      </Label>
                      <Input
                        id="linkedIn"
                        type="url"
                        value={profileData.socialLinks.linkedIn}
                        onChange={(e) => handleSocialLinksChange('linkedIn', e.target.value)}
                        disabled={!isEditing}
                        placeholder="https://linkedin.com/in/username"
                      />
                      {!isEditing && profileData.socialLinks.linkedIn && (
                        <p className="text-xs text-muted-foreground">
                          Username: {formatUsernameForSocial(profileData.socialLinks.linkedIn, 'linkedIn')}
                        </p>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="github" className="flex items-center gap-2">
                        <Github className="h-4 w-4" />
                        GitHub
                      </Label>
                      <Input
                        id="github"
                        type="url"
                        value={profileData.socialLinks.github}
                        onChange={(e) => handleSocialLinksChange('github', e.target.value)}
                        disabled={!isEditing}
                        placeholder="https://github.com/username"
                      />
                      {!isEditing && profileData.socialLinks.github && (
                        <p className="text-xs text-muted-foreground">
                          Username: {formatUsernameForSocial(profileData.socialLinks.github, 'github')}
                        </p>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="x" className="flex items-center gap-2">
                        <Twitter className="h-4 w-4" />
                        X (Twitter)
                      </Label>
                      <Input
                        id="x"
                        type="url"
                        value={profileData.socialLinks.x}
                        onChange={(e) => handleSocialLinksChange('x', e.target.value)}
                        disabled={!isEditing}
                        placeholder="https://twitter.com/username"
                      />
                      {!isEditing && profileData.socialLinks.x && (
                        <p className="text-xs text-muted-foreground">
                          Username: {formatUsernameForSocial(profileData.socialLinks.x, 'x')}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Additional Information</h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="skills">Skills & Expertise</Label>
                    <Textarea
                      id="skills"
                      value={profileData.skills}
                      onChange={(e) => handleFieldChange('skills', e.target.value)}
                      disabled={!isEditing}
                      placeholder="List your skills, separated by commas"
                      rows={3}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="description">About Me</Label>
                    <Textarea
                      id="description"
                      value={profileData.description}
                      onChange={(e) => handleFieldChange('description', e.target.value)}
                      disabled={!isEditing}
                      placeholder="Tell us about yourself..."
                      rows={4}
                      maxLength={750}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{profileData.description.split(/\s+/).filter(Boolean).length} / 150 words</span>
                      <span>{profileData.description.length} / 750 characters</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Display Social Links when not editing */}
          {!isEditing && (
            <div className="mt-8 pt-8 border-t">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Social Profiles
                </h2>
                {Object.values(profileData.socialLinks).some(link => link) && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Building className="h-4 w-4" />
                    Connected Profiles
                  </div>
                )}
              </div>
              
              <div className="flex flex-wrap gap-4">
                {profileData.socialLinks.instagram && (
                  <a
                    href={profileData.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-100 rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
                  >
                    <div className="p-2 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg">
                      <Instagram className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">Instagram</p>
                      <p className="text-sm text-muted-foreground">
                        {formatUsernameForSocial(profileData.socialLinks.instagram, 'instagram')}
                      </p>
                    </div>
                  </a>
                )}
                
                {profileData.socialLinks.linkedIn && (
                  <a
                    href={profileData.socialLinks.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-50 to-sky-50 border border-blue-100 rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
                  >
                    <div className="p-2 bg-gradient-to-r from-blue-600 to-sky-600 rounded-lg">
                      <Linkedin className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">LinkedIn</p>
                      <p className="text-sm text-muted-foreground">
                        {formatUsernameForSocial(profileData.socialLinks.linkedIn, 'linkedIn')}
                      </p>
                    </div>
                  </a>
                )}
                
                {profileData.socialLinks.github && (
                  <a
                    href={profileData.socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-gray-50 to-slate-50 border border-gray-100 rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
                  >
                    <div className="p-2 bg-gradient-to-r from-gray-800 to-slate-800 rounded-lg">
                      <Github className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">GitHub</p>
                      <p className="text-sm text-muted-foreground">
                        {formatUsernameForSocial(profileData.socialLinks.github, 'github')}
                      </p>
                    </div>
                  </a>
                )}
                
                {profileData.socialLinks.x && (
                  <a
                    href={profileData.socialLinks.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-slate-50 to-zinc-50 border border-slate-100 rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
                  >
                    <div className="p-2 bg-gradient-to-r from-black to-gray-800 rounded-lg">
                      <Twitter className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">X (Twitter)</p>
                      <p className="text-sm text-muted-foreground">
                        {formatUsernameForSocial(profileData.socialLinks.x, 'x')}
                      </p>
                    </div>
                  </a>
                )}
                
                {!profileData.socialLinks.instagram && !profileData.socialLinks.linkedIn && 
                 !profileData.socialLinks.github && !profileData.socialLinks.x && (
                  <div className="w-full p-6 text-center border-2 border-dashed border-muted rounded-xl">
                    <Globe className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">
                      No social profiles added yet. Click "Edit Profile" to add them.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Account Details (Read-only) */}
          <div className="mt-8 pt-8 border-t">
            <h2 className="text-xl font-semibold mb-4">Account Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground mb-1">User ID</p>
                <p className="font-medium">@{user.userId}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Member Since</p>
                <p className="font-medium">{user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { 
                  month: 'long', 
                  year: 'numeric' 
                }) : 'November 2024'}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Account Status</p>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  user.status === 'ACTIVE' 
                    ? 'bg-green-100 text-green-700'
                    : user.status === 'PENDING'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                  {user.status || 'Active'}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}