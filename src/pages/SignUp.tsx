import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Layout } from '@/components/layout/Layout';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import { 
  UserIcon, 
  BookOpenIcon, 
  LockClosedIcon, 
  MapPinIcon, 
  AcademicCapIcon,
  BriefcaseIcon,
  UsersIcon,
  TrophyIcon,
  SparklesIcon
} from '@heroicons/react/24/solid';

type Step = 1 | 2 | 3;
type UserType = 'STUDENT' | 'ALUMNI' | 'PROFESSOR';

const indianStates = [
  'Andhra Pradesh', 'Telangana', 'Karnataka', 'Tamil Nadu', 'Kerala',
  'Maharashtra', 'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'Bihar',
  'West Bengal', 'Jharkhand', 'Odisha', 'Chhattisgarh', 'Madhya Pradesh',
];

const departments = [
  'Computer Science and Engineering','Metallurgical and Materials Engineering','Civil Engineering','Electrical Engineering', 'English', 'Physics', 'Chemistry', 'Mathematics', 'Management Studies',
  'Life Sciences','Mass Communication','Korean', 'Environmental Science', 'Other',
];

const qualifications = [
  'Ph.D',
  'M.Tech',
  'M.Sc',
  'M.A',
  'B.Tech',
  'B.Sc',
  'B.A',
  'M.Phil',
  'Post Doctorate',
  'Other'
];

const specializations = [
  'Artificial Intelligence',
  'Machine Learning',
  'Data Science',
  'Computer Networks',
  'Software Engineering',
  'Database Systems',
  'Cyber Security',
  'Web Technologies',
  'Mobile Computing',
  'Cloud Computing',
  'Internet of Things',
  'Embedded Systems',
  'VLSI Design',
  'Digital Signal Processing',
  'Power Systems',
  'Control Systems',
  'Structural Engineering',
  'Environmental Engineering',
  'Transportation Engineering',
  'Geotechnical Engineering',
  'Organic Chemistry',
  'Inorganic Chemistry',
  'Physical Chemistry',
  'Analytical Chemistry',
  'Theoretical Physics',
  'Experimental Physics',
  'Astrophysics',
  'Nuclear Physics',
  'Pure Mathematics',
  'Applied Mathematics',
  'Statistics',
  'Computational Mathematics',
  'Literature',
  'Linguistics',
  'Cultural Studies',
  'Translation Studies',
  'Business Management',
  'Finance',
  'Marketing',
  'Human Resources',
  'Biotechnology',
  'Microbiology',
  'Biochemistry',
  'Genetics',
  'Media Studies',
  'Journalism',
  'Public Relations',
  'Advertising',
  'Korean Language',
  'Korean Literature',
  'Korean Culture',
  'Environmental Studies',
  'Climate Change',
  'Sustainability',
  'Other'
];

export default function SignUp() {
  const [step, setStep] = useState<Step>(1);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    state: '',
    district: '',
    city: '',
    pincode: '',
    role: '' as UserType | '',
    department: '',
    preferredName: '',
    userName: '',
    password: '',
    confirmPassword: '',
    // Student fields
    rollNo: '',
    course: '',
    skills: '',
    studentAchievements: '',
    // Alumni fields
    graduatedYear: '',
    currentStatus: '',
    currentCompany: '',
    alumniAchievements: '',
    currentLocation: '',
    // Professor fields
    designation: '',
    qualification: '',
    specialization: '',
    experience: '',
    researchInterests: '',
  });
  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null);
  const [checkingUsername, setCheckingUsername] = useState(false);
  const { signup, checkUsernameAvailability } = useAuth();
  const navigate = useNavigate();

  // Real-time username availability check
  useEffect(() => {
    let isMounted = true;

    const checkUsername = async () => {
      if (formData.userName && formData.userName.length >= 3 && /^[a-zA-Z0-9_]+$/.test(formData.userName)) {
        setCheckingUsername(true);
        try {
          const available = await checkUsernameAvailability(formData.userName);
          if (isMounted) {
            setUsernameAvailable(available);
            if (!available) {
              setFieldErrors(prev => ({
                ...prev,
                userName: 'This username is already taken. Please choose another one.'
              }));
            } else {
              setFieldErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors.userName;
                return newErrors;
              });
            }
          }
        } catch (error) {
          console.error('Error checking username:', error);
          if (isMounted) setUsernameAvailable(null);
        } finally {
          if (isMounted) setCheckingUsername(false);
        }
      } else {
        if (isMounted) {
          setUsernameAvailable(null);
          setCheckingUsername(false);
        }
      }
    };

    const timer = setTimeout(checkUsername, 500);
    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [formData.userName, checkUsernameAvailability]);

  const validateField = (field: string, value: string): string => {
    switch (field) {
      case 'phone':
        if (!value) return 'Phone number is required';
        if (!/^[6-9]\d{9}$/.test(value)) return 'Please enter a valid Indian mobile number starting with 6-9';
        return '';
      
      case 'userName':
        if (!value) return 'User ID is required';
        if (value.length < 3) return 'User ID must be at least 3 characters';
        if (!/^[a-zA-Z0-9_]+$/.test(value)) return 'User ID can only contain letters, numbers, and underscores';
        return '';
      
      case 'email':
        if (!value) return 'Email address is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
        return '';
      
      case 'name':
        if (!value.trim()) return 'Full name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return '';
      
      case 'preferredName':
        if (!value.trim()) return 'Preferred name is required';
        if (value.trim().length < 2) return 'Preferred name must be at least 2 characters';
        return '';
      
      case 'password':
        if (!value) return 'Password is required';
        if (value.length < 6) return 'Password must be at least 6 characters';
        return '';
      
      case 'department':
        if (!value.trim()) return 'Department is required';
        return '';
      
      case 'state':
        if (!value.trim()) return 'State is required';
        return '';
      
      case 'district':
        if (!value.trim()) return 'District is required';
        return '';
      
      case 'city':
        if (!value.trim()) return 'City/Village is required';
        return '';
      
      case 'pincode':
        if (!value.trim()) return 'Pincode is required';
        if (!/^\d{6}$/.test(value)) return 'Pincode must be 6 digits';
        return '';
      
      case 'rollNo':
        if (!value.trim()) return 'Roll number is required';
        if (!/^\d+$/.test(value)) return 'Roll number can only contain numbers';
        if (value.length > 20) return 'Roll number is too long';
        return '';
      
      case 'course':
        if (!value.trim()) return 'Course is required';
        return '';
      
      case 'skills':
        if (!value.trim()) return 'Skills are required';
        return '';
      
      case 'studentAchievements':
        if (!value.trim()) return 'Student achievements are required';
        return '';
      
      case 'graduatedYear':
        if (!value.trim()) return 'Graduation year is required';
        const year = parseInt(value);
        if (isNaN(year) || year < 2000 || year > new Date().getFullYear()) {
          return 'Please enter a valid graduation year';
        }
        return '';
      
      case 'currentStatus':
        if (!value.trim()) return 'Current status is required';
        return '';
      
      case 'currentCompany':
        if (!value.trim()) return 'Current company is required';
        return '';
      
      case 'alumniAchievements':
        if (!value.trim()) return 'Alumni achievements are required';
        return '';
      
      case 'currentLocation':
        if (!value.trim()) return 'Current location is required';
        return '';
      
      case 'designation':
        if (!value.trim()) return 'Designation is required';
        return '';
      
      case 'qualification':
        if (!value.trim()) return 'Qualification is required';
        return '';
      
      case 'specialization':
        if (!value.trim()) return 'Specialization is required';
        if (value.trim().length < 2) return 'Specialization must be at least 2 characters';
        return '';
      
      case 'experience':
        if (!value.trim()) return 'Experience is required';
        return '';
      
      case 'researchInterests':
        if (!value.trim()) return 'Research interests are required';
        return '';
      
      default:
        return '';
    }
  };

  const validateStep1 = (): boolean => {
    const errors: Record<string, string> = {};
    
    const nameError = validateField('name', formData.name);
    if (nameError) errors.name = nameError;
    
    const phoneError = validateField('phone', formData.phone);
    if (phoneError) errors.phone = phoneError;
    
    const emailError = validateField('email', formData.email);
    if (emailError) errors.email = emailError;
    
    const userNameError = validateField('userName', formData.userName);
    if (userNameError) errors.userName = userNameError;
    
    const passwordError = validateField('password', formData.password);
    if (passwordError) errors.password = passwordError;
    
    if (!formData.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    
    const preferredNameError = validateField('preferredName', formData.preferredName);
    if (preferredNameError) errors.preferredName = preferredNameError;
    
    const departmentError = validateField('department', formData.department);
    if (departmentError) errors.department = departmentError;
    
    const stateError = validateField('state', formData.state);
    if (stateError) errors.state = stateError;
    
    const districtError = validateField('district', formData.district);
    if (districtError) errors.district = districtError;
    
    const cityError = validateField('city', formData.city);
    if (cityError) errors.city = cityError;
    
    const pincodeError = validateField('pincode', formData.pincode);
    if (pincodeError) errors.pincode = pincodeError;
    
    // Check username availability
    if (formData.userName && usernameAvailable === false) {
      errors.userName = 'This username is already taken';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const errors: Record<string, string> = {};
    
    if (!formData.role) {
      errors.role = 'Please select your academic status';
    }
    
    if (formData.role === 'STUDENT') {
      const rollNoError = validateField('rollNo', formData.rollNo);
      if (rollNoError) errors.rollNo = rollNoError;
      
      const courseError = validateField('course', formData.course);
      if (courseError) errors.course = courseError;
      
      const skillsError = validateField('skills', formData.skills);
      if (skillsError) errors.skills = skillsError;
      
      const studentAchievementsError = validateField('studentAchievements', formData.studentAchievements);
      if (studentAchievementsError) errors.studentAchievements = studentAchievementsError;
    }
    
    if (formData.role === 'ALUMNI') {
      const graduatedYearError = validateField('graduatedYear', formData.graduatedYear);
      if (graduatedYearError) errors.graduatedYear = graduatedYearError;
      
      const currentStatusError = validateField('currentStatus', formData.currentStatus);
      if (currentStatusError) errors.currentStatus = currentStatusError;
      
      const currentCompanyError = validateField('currentCompany', formData.currentCompany);
      if (currentCompanyError) errors.currentCompany = currentCompanyError;
      
      const alumniAchievementsError = validateField('alumniAchievements', formData.alumniAchievements);
      if (alumniAchievementsError) errors.alumniAchievements = alumniAchievementsError;
      
      const currentLocationError = validateField('currentLocation', formData.currentLocation);
      if (currentLocationError) errors.currentLocation = currentLocationError;
    }
    
    if (formData.role === 'PROFESSOR') {
      const designationError = validateField('designation', formData.designation);
      if (designationError) errors.designation = designationError;
      
      const qualificationError = validateField('qualification', formData.qualification);
      if (qualificationError) errors.qualification = qualificationError;
      
      const specializationError = validateField('specialization', formData.specialization);
      if (specializationError) errors.specialization = specializationError;
      
      const experienceError = validateField('experience', formData.experience);
      if (experienceError) errors.experience = experienceError;
      
      const researchInterestsError = validateField('researchInterests', formData.researchInterests);
      if (researchInterestsError) errors.researchInterests = researchInterestsError;
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };


  const handleNext = () => {
    let isValid = false;
    
    if (step === 1) {
      isValid = validateStep1();
    } else if (step === 2) {
      isValid = validateStep2();
    }

    if (isValid) {
      if (step === 2) {
        // Submit form when moving from step 2
        handleSubmit();
      } else {
        setStep((prev) => (prev + 1) as Step);
      }
    } else {
      toast.error('Please fix the errors before proceeding');
    }
  };

  const handleBack = () => {
    setFieldErrors({});
    setStep((prev) => (prev - 1) as Step);
  };

  const handleFieldChange = (field: string, value: string) => {
    let processedValue = value;
    
    // Special handling for roll number - only allow numbers
    if (field === 'rollNo') {
      processedValue = value.replace(/\D/g, ''); // Remove all non-digit characters
    }
    
    // Special handling for phone - only allow numbers
    if (field === 'phone') {
      processedValue = value.replace(/\D/g, '').slice(0, 10);
    }
    
    // Special handling for pincode - only allow numbers
    if (field === 'pincode') {
      processedValue = value.replace(/\D/g, '').slice(0, 6);
    }
    
    setFormData(prev => ({ ...prev, [field]: processedValue }));
    
    if (!formData.userName || formData.userName.length < 3 || !/^[a-zA-Z0-9_]+$/.test(formData.userName)) {
      setUsernameAvailable(null);
      setCheckingUsername(false);
      return;
    }

    // Real-time validation for critical fields
    const criticalFields = ['phone', 'userName', 'email', 'name', 'preferredName', 'password', 'department', 'state', 'district', 'city', 'pincode', 'rollNo', 'course', 'skills', 'studentAchievements', 'graduatedYear', 'currentStatus', 'currentCompany', 'alumniAchievements', 'currentLocation', 'designation', 'qualification', 'specialization', 'experience', 'researchInterests'];
    if (criticalFields.includes(field)) {
      const error = validateField(field, processedValue);
      setFieldErrors(prev => ({
        ...prev,
        [field]: error
      }));
    } else {
      // Clear field error when user starts typing
      if (fieldErrors[field]) {
        setFieldErrors(prev => {
          const newErrors = { ...prev };
          delete newErrors[field];
          return newErrors;
        });
      }
    }

    // Reset username availability when username changes
    if (field === 'userName') {
      setUsernameAvailable(null);
    }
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

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }
    
    if (!validateStep2()) {
      toast.error('Please fix the errors before submitting');
      return;
    }

    setIsLoading(true);
    setFieldErrors({});

    try {
      // Prepare the data with proper formatting
      const formattedData = {
        ...formData,
        // Ensure rollNo is sent as string of numbers only
        rollNo: formData.rollNo.replace(/\D/g, ''),
        // Ensure phone is sent as string of numbers only
        phone: formData.phone.replace(/\D/g, ''),
        // Ensure pincode is sent as string of numbers only
        pincode: formData.pincode.replace(/\D/g, '')
      };
      
      const success = await signup(formattedData, profilePhoto);
      
      if (success) {
        setStep(3);
      }
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStepTitle = (): string => {
    switch (step) {
      case 1: return 'Personal Information';
      case 2: return 'Academic Details';
      case 3: return 'Registration Complete';
      default: return 'Sign Up';
    }
  };

  const getStepDescription = (): string => {
    switch (step) {
      case 1: return 'Tell us about yourself';
      case 2: return 'Share your academic background';
      case 3: return 'Welcome to Telugu University!';
      default: return 'Join our community';
    }
  };

  const getStepIcon = () => {
    switch (step) {
      case 1: return <UserIcon className="w-5 h-5" />;
      case 2: return <BookOpenIcon className="w-5 h-5" />;
      case 3: return <TrophyIcon className="w-5 h-5" />;
      default: return <UsersIcon className="w-5 h-5" />;
    }
  };

  // Floating animation styles
  const floatingElements = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    size: Math.random() * 20 + 10,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5,
    color: `rgba(${Math.floor(Math.random() * 100) + 150}, ${Math.floor(Math.random() * 100) + 150}, 255, 0.1)`
  }));

  return (
    <Layout>
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900"></div>
        
        {/* Floating Elements */}
        {floatingElements.map((el) => (
          <div
            key={el.id}
            className="absolute rounded-full animate-float"
            style={{
              width: `${el.size}px`,
              height: `${el.size}px`,
              background: el.color,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${el.duration}s`,
              animationDelay: `${el.delay}s`,
            }}
          />
        ))}
        
        {/* Animated Orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-indigo-400/10 to-blue-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="min-h-[calc(100vh-4rem)] py-12 px-4 relative">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 animate-scale-in bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/50 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-[1.005]">
            {/* Header with Icon and Gradient */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg transform transition-all duration-300 hover:scale-110 hover:rotate-12">
                  {getStepIcon()}
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {getStepTitle()}
                  </h1>
                  <p className="text-muted-foreground mt-1">{getStepDescription()}</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
                  Step {step} of {step === 3 ? 3 : 2}
                </span>
                <span className="text-sm text-muted-foreground">
                  {step === 1 && 'Personal Details'}
                  {step === 2 && 'Academic Info'}
                  {step === 3 && 'Complete'}
                </span>
              </div>
              
              {/* Animated Progress Bar */}
              <div className="mt-2 flex space-x-2">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={`h-2 flex-1 rounded-full transition-all duration-500 transform hover:scale-y-125 ${
                      s < step ? 'bg-gradient-to-r from-purple-500 to-pink-500 shadow-glow' : 
                      s === step ? 'bg-gradient-to-r from-purple-400 to-pink-400 shadow-glow animate-pulse' : 'bg-muted'
                    }`}
                  />
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <div className="space-y-6 animate-fade-in">
                  {/* Main Personal Info */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <UserIcon className="w-4 h-4 text-purple-500" />
                        <Label htmlFor="name" className="flex items-center gap-1">
                          Full Name <span className="text-red-500">*</span>
                        </Label>
                      </div>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder="Enter your full name"
                        className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                          fieldErrors.name ? 'border-red-500' : ''
                        }`}
                      />
                      {fieldErrors.name && (
                        <p className="text-sm text-red-500 animate-shake">{fieldErrors.name}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <UserIcon className="w-4 h-4 text-purple-500" />
                        <Label htmlFor="preferredName" className="flex items-center gap-1">
                          Preferred Name <span className="text-red-500">*</span>
                        </Label>
                      </div>
                      <Input
                        id="preferredName"
                        value={formData.preferredName}
                        onChange={(e) => handleFieldChange('preferredName', e.target.value)}
                        placeholder="How would you like to be addressed?"
                        className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                          fieldErrors.preferredName ? 'border-red-500' : ''
                        }`}
                      />
                      {fieldErrors.preferredName && (
                        <p className="text-sm text-red-500 animate-shake">{fieldErrors.preferredName}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <SparklesIcon className="w-4 h-4 text-purple-500" />
                        <Label htmlFor="userName" className="flex items-center gap-1">
                          User ID <span className="text-red-500">*</span>
                        </Label>
                      </div>
                      <div className="relative">
                        <Input
                          id="userName"
                          value={formData.userName}
                          onChange={(e) => handleFieldChange('userName', e.target.value.toLowerCase().replace(/\s/g, ''))}
                          placeholder="Choose a unique user ID"
                          className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md pr-20 ${
                            fieldErrors.userName ? 'border-red-500' : ''
                          } ${usernameAvailable === true ? 'border-green-500 shadow-green-200' : ''} ${
                            checkingUsername ? 'border-blue-500 shadow-blue-200' : ''
                          }`}
                        />
                        {checkingUsername && (
                          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-500"></div>
                          </div>
                        )}
                        {usernameAvailable === true && !checkingUsername && (
                          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 animate-pulse">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        )}
                        {usernameAvailable === false && !checkingUsername && (
                          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500 animate-pulse">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </div>
                        )}
                      </div>
                      {fieldErrors.userName ? (
                        <p className="text-sm text-red-500 animate-shake">{fieldErrors.userName}</p>
                      ) : checkingUsername ? (
                        <p className="text-sm text-purple-600 animate-pulse">Checking username availability...</p>
                      ) : usernameAvailable === true ? (
                        <p className="text-sm text-green-600 animate-fade-in">✓ Username is available!</p>
                      ) : usernameAvailable === false ? (
                        <p className="text-sm text-red-600 animate-shake">✗ Username is already taken</p>
                      ) : (
                        <p className="text-xs text-muted-foreground">
                          Must be 3-50 characters, letters, numbers, and underscores only
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <SparklesIcon className="w-4 h-4 text-purple-500" />
                        <Label htmlFor="phone" className="flex items-center gap-1">
                          Phone Number <span className="text-red-500">*</span>
                        </Label>
                      </div>
                      <div className="flex transition-all duration-300 hover:scale-[1.01]">
                        <div className="flex items-center px-3 border border-r-0 rounded-l-md bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 text-sm text-purple-600 dark:text-purple-300 transition-all duration-300">
                          +91
                        </div>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          placeholder="10-digit mobile number"
                          maxLength={10}
                          className={`rounded-l-none transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                            fieldErrors.phone ? 'border-red-500' : ''
                          }`}
                        />
                      </div>
                      {fieldErrors.phone ? (
                        <p className="text-sm text-red-500 animate-shake">{fieldErrors.phone}</p>
                      ) : (
                        <p className="text-xs text-muted-foreground">
                          Must be a valid Indian mobile number starting with 6, 7, 8, or 9
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <MapPinIcon className="w-4 h-4 text-purple-500" />
                        <Label htmlFor="email" className="flex items-center gap-1">
                          Email Address <span className="text-red-500">*</span>
                        </Label>
                      </div>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="your.email@example.com"
                        className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                          fieldErrors.email ? 'border-red-500' : ''
                        }`}
                      />
                      {fieldErrors.email ? (
                        <p className="text-sm text-red-500 animate-shake">{fieldErrors.email}</p>
                      ) : (
                        <p className="text-xs text-muted-foreground">OTP verification will be required</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <AcademicCapIcon className="w-4 h-4 text-purple-500" />
                        <Label htmlFor="department" className="flex items-center gap-1">
                          Department <span className="text-red-500">*</span>
                        </Label>
                      </div>
                      <Select 
                        value={formData.department} 
                        onValueChange={(value) => handleFieldChange('department', value)}
                      >
                        <SelectTrigger className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                          fieldErrors.department ? 'border-red-500' : ''
                        }`}>
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          {departments.map((dept) => (
                            <SelectItem 
                              key={dept} 
                              value={dept}
                              className="transition-all duration-200 hover:bg-purple-50 hover:text-purple-700"
                            >
                              {dept}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {fieldErrors.department && (
                        <p className="text-sm text-red-500 animate-shake">{fieldErrors.department}</p>
                      )}
                    </div>

                    {/* Password Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="password" className="flex items-center gap-2">
                          <LockClosedIcon className="w-4 h-4 text-purple-500" />
                          Password <span className="text-red-500">*</span>
                        </Label>
                        <div className="relative">
                          <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            value={formData.password}
                            onChange={(e) => handleFieldChange("password", e.target.value)}
                            placeholder="Minimum 6 characters"
                            className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md pr-12 ${
                              fieldErrors.password ? "border-red-500" : ""
                            }`}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-3 flex items-center transition-all duration-300 hover:scale-110"
                          >
                            {showPassword ? (
                              <EyeSlashIcon className="h-5 w-5 text-purple-500 hover:text-purple-700" />
                            ) : (
                              <EyeIcon className="h-5 w-5 text-purple-500 hover:text-purple-700" />
                            )}
                          </button>
                        </div>
                        {fieldErrors.password && (
                          <p className="text-sm text-red-500 animate-shake">{fieldErrors.password}</p>
                        )}
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="confirmPassword" className="flex items-center gap-2">
                          <LockClosedIcon className="w-4 h-4 text-purple-500" />
                          Confirm Password <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="confirmPassword"
                          type="password"
                          value={formData.confirmPassword}
                          onChange={(e) => handleFieldChange('confirmPassword', e.target.value)}
                          placeholder="Re-enter your password"
                          className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                            fieldErrors.confirmPassword ? 'border-red-500' : ''
                          }`}
                        />
                        {fieldErrors.confirmPassword && (
                          <p className="text-sm text-red-500 animate-shake">{fieldErrors.confirmPassword}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Address Information */}
                  <div className="border-t pt-4 border-purple-100 dark:border-purple-900/30">
                    <h3 className="font-medium mb-4 text-purple-700 dark:text-purple-300 flex items-center gap-2">
                      <MapPinIcon className="w-4 h-4" />
                      Address Information <span className="text-red-500">*</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="state" className="flex items-center gap-1">
                          State <span className="text-red-500">*</span>
                        </Label>
                        <Select 
                          value={formData.state} 
                          onValueChange={(value) => handleFieldChange('state', value)}
                        >
                          <SelectTrigger className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                            fieldErrors.state ? 'border-red-500' : ''
                          }`}>
                            <SelectValue placeholder="Select state" />
                          </SelectTrigger>
                          <SelectContent>
                            {indianStates.map((state) => (
                              <SelectItem key={state} value={state} className="transition-all duration-200 hover:bg-purple-50 hover:text-purple-700">
                                {state}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {fieldErrors.state && (
                          <p className="text-sm text-red-500 animate-shake">{fieldErrors.state}</p>
                        )}
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="district" className="flex items-center gap-1">
                          District <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="district"
                          value={formData.district}
                          onChange={(e) => handleFieldChange('district', e.target.value)}
                          placeholder="District"
                          className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                            fieldErrors.district ? 'border-red-500' : ''
                          }`}
                        />
                        {fieldErrors.district && (
                          <p className="text-sm text-red-500 animate-shake">{fieldErrors.district}</p>
                        )}
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="city" className="flex items-center gap-1">
                          City/Village <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="city"
                          value={formData.city}
                          onChange={(e) => handleFieldChange('city', e.target.value)}
                          placeholder="City/Village"
                          className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                            fieldErrors.city ? 'border-red-500' : ''
                          }`}
                        />
                        {fieldErrors.city && (
                          <p className="text-sm text-red-500 animate-shake">{fieldErrors.city}</p>
                        )}
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="pincode" className="flex items-center gap-1">
                          Pincode <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="pincode"
                          value={formData.pincode}
                          onChange={(e) => handleFieldChange('pincode', e.target.value)}
                          placeholder="Pincode"
                          maxLength={6}
                          className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                            fieldErrors.pincode ? 'border-red-500' : ''
                          }`}
                        />
                        {fieldErrors.pincode ? (
                          <p className="text-sm text-red-500 animate-shake">{fieldErrors.pincode}</p>
                        ) : (
                          <p className="text-xs text-muted-foreground">
                            Only numbers allowed (6 digits)
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Profile Photo */}
                  <div className="border-t pt-4 border-purple-100 dark:border-purple-900/30">
                    <div className="space-y-2">
                      <Label htmlFor="photo" className="flex items-center gap-2">
                        <SparklesIcon className="w-4 h-4 text-purple-500" />
                        Profile Photo (Optional)
                      </Label>
                      <div className="flex items-center gap-4">
                        <Input
                          id="photo"
                          type="file"
                          accept=".jpg,.jpeg,.png,.pdf"
                          onChange={handleFileChange}
                          className="transition-all duration-300 hover:border-purple-300 hover:shadow-md"
                        />
                        {profilePhoto && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => setProfilePhoto(null)}
                            className="transition-all duration-300 hover:scale-110"
                          >
                            Clear
                          </Button>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {profilePhoto 
                          ? `Selected: ${profilePhoto.name} (${(profilePhoto.size / 1024 / 1024).toFixed(2)} MB)`
                          : 'Upload JPEG, PNG, or PDF (max 5MB)'
                        }
                      </p>
                    </div>
                  </div>

                  <Button 
                    type="button" 
                    onClick={handleNext} 
                    className="w-full mt-6 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                    size="lg"
                  >
                    <span className="bg-gradient-to-r from-white to-white bg-clip-text text-transparent">
                      Continue to Academic Details
                    </span>
                    <SparklesIcon className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6 animate-fade-in">
                  {/* Role Selection */}
                  <div className="space-y-4">
                    <div className="space-y-3">
                      <Label className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
                        <AcademicCapIcon className="w-4 h-4" />
                        Academic Status <span className="text-red-500">*</span>
                      </Label>
                      <RadioGroup
                        value={formData.role}
                        onValueChange={(value) => handleFieldChange('role', value)}
                        className="space-y-3"
                      >
                        {[
                          { value: 'STUDENT', label: 'Currently Studying', description: 'I am currently a student at CUJ', icon: <AcademicCapIcon className="w-5 h-5" /> },
                          { value: 'ALUMNI', label: 'Graduated (Alumni)', description: 'I have graduated from CUJ', icon: <BriefcaseIcon className="w-5 h-5" /> },
                          { value: 'PROFESSOR', label: 'Professor/Faculty', description: 'I am a professor or faculty member', icon: <BookOpenIcon className="w-5 h-5" /> }
                        ].map((item) => (
                          <div 
                            key={item.value}
                            className={`flex items-center space-x-3 p-4 border rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg cursor-pointer ${
                              formData.role === item.value 
                                ? 'border-purple-500 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30' 
                                : 'hover:border-purple-300 hover:bg-accent/50'
                            }`}
                            onClick={() => handleFieldChange('role', item.value)}
                          >
                            <div className={`p-2 rounded-lg transition-all duration-300 ${
                              formData.role === item.value 
                                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' 
                                : 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300'
                            }`}>
                              {item.icon}
                            </div>
                            <RadioGroupItem value={item.value} id={item.value} className="hidden" />
                            <Label htmlFor={item.value} className="cursor-pointer flex-1">
                              <div className="font-medium">{item.label}</div>
                              <div className="text-sm text-muted-foreground">{item.description}</div>
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                      {fieldErrors.role && (
                        <p className="text-sm text-red-500 animate-shake">{fieldErrors.role}</p>
                      )}
                    </div>

                    {/* Dynamic Fields Based on Role */}
                    {formData.role && (
                      <div className="border-t pt-4 space-y-4 border-purple-100 dark:border-purple-900/30">
                        {formData.role === 'STUDENT' && (
                          <>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="rollNo" className="flex items-center gap-1">
                                  Roll Number <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                  id="rollNo"
                                  value={formData.rollNo}
                                  onChange={(e) => handleFieldChange('rollNo', e.target.value)}
                                  placeholder="Numbers only"
                                  className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                                    fieldErrors.rollNo ? 'border-red-500' : ''
                                  }`}
                                />
                                {fieldErrors.rollNo ? (
                                  <p className="text-sm text-red-500 animate-shake">{fieldErrors.rollNo}</p>
                                ) : (
                                  <p className="text-xs text-muted-foreground">
                                    Roll number can only contain numbers
                                  </p>
                                )}
                              </div>
                              
                              <div className="space-y-2">
                                <Label htmlFor="course" className="flex items-center gap-1">
                                  Course <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                  id="course"
                                  value={formData.course}
                                  onChange={(e) => handleFieldChange('course', e.target.value)}
                                  placeholder="e.g., B-Tech, Integrated Bsc-Msc"
                                  className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                                    fieldErrors.course ? 'border-red-500' : ''
                                  }`}
                                />
                                {fieldErrors.course && (
                                  <p className="text-sm text-red-500 animate-shake">{fieldErrors.course}</p>
                                )}
                              </div>
                            </div>
                            
                            <div className="space-y-2">
                              <Label htmlFor="skills" className="flex items-center gap-1">
                                <SparklesIcon className="w-4 h-4 text-purple-500" />
                                Skills <span className="text-red-500">*</span>
                              </Label>
                              <Textarea
                                id="skills"
                                value={formData.skills}
                                onChange={(e) => handleFieldChange('skills', e.target.value)}
                                placeholder="Briefly describe your skills..."
                                rows={3}
                                className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md focus:border-purple-500 ${
                                  fieldErrors.skills ? 'border-red-500' : ''
                                }`}
                              />
                              {fieldErrors.skills && (
                                <p className="text-sm text-red-500 animate-shake">{fieldErrors.skills}</p>
                              )}
                            </div>
                            
                            <div className="space-y-2">
                              <Label htmlFor="studentAchievements" className="flex items-center gap-1">
                                <TrophyIcon className="w-4 h-4 text-purple-500" />
                                Student Achievements <span className="text-red-500">*</span>
                              </Label>
                              <Textarea
                                id="studentAchievements"
                                value={formData.studentAchievements}
                                onChange={(e) => handleFieldChange('studentAchievements', e.target.value)}
                                placeholder="Describe your achievements, awards, projects, etc..."
                                rows={4}
                                className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md focus:border-purple-500 ${
                                  fieldErrors.studentAchievements ? 'border-red-500' : ''
                                }`}
                              />
                              {fieldErrors.studentAchievements && (
                                <p className="text-sm text-red-500 animate-shake">{fieldErrors.studentAchievements}</p>
                              )}
                            </div>
                          </>
                        )}

                        {formData.role === 'ALUMNI' && (
                          <>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="graduatedYear" className="flex items-center gap-1">
                                  Graduation Year <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                  id="graduatedYear"
                                  type="number"
                                  value={formData.graduatedYear}
                                  onChange={(e) => handleFieldChange('graduatedYear', e.target.value)}
                                  placeholder="e.g., 2023"
                                  min="2000"
                                  max={new Date().getFullYear()}
                                  className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                                    fieldErrors.graduatedYear ? 'border-red-500' : ''
                                  }`}
                                />
                                {fieldErrors.graduatedYear && (
                                  <p className="text-sm text-red-500 animate-shake">{fieldErrors.graduatedYear}</p>
                                )}
                              </div>
                              
                              <div className="space-y-2">
                                <Label htmlFor="currentStatus" className="flex items-center gap-1">
                                  Current Status <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                  id="currentStatus"
                                  value={formData.currentStatus}
                                  onChange={(e) => handleFieldChange('currentStatus', e.target.value)}
                                  placeholder="e.g., Software Engineer, Pursuing Masters"
                                  className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                                    fieldErrors.currentStatus ? 'border-red-500' : ''
                                  }`}
                                />
                                {fieldErrors.currentStatus && (
                                  <p className="text-sm text-red-500 animate-shake">{fieldErrors.currentStatus}</p>
                                )}
                              </div>
                            </div>
                            
                            <div className="space-y-2">
                              <Label htmlFor="currentCompany" className="flex items-center gap-1">
                                <BriefcaseIcon className="w-4 h-4 text-purple-500" />
                                Current Company <span className="text-red-500">*</span>
                              </Label>
                              <Input
                                id="currentCompany"
                                value={formData.currentCompany}
                                onChange={(e) => handleFieldChange('currentCompany', e.target.value)}
                                placeholder="Enter your current company name"
                                className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                                  fieldErrors.currentCompany ? 'border-red-500' : ''
                                }`}
                              />
                              {fieldErrors.currentCompany && (
                                <p className="text-sm text-red-500 animate-shake">{fieldErrors.currentCompany}</p>
                              )}
                            </div>
                            
                            <div className="space-y-2">
                              <Label htmlFor="currentLocation" className="flex items-center gap-1">
                                <MapPinIcon className="w-4 h-4 text-purple-500" />
                                Current Location <span className="text-red-500">*</span>
                              </Label>
                              <Input
                                id="currentLocation"
                                value={formData.currentLocation}
                                onChange={(e) => handleFieldChange('currentLocation', e.target.value)}
                                placeholder="Enter your current location"
                                className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                                  fieldErrors.currentLocation ? 'border-red-500' : ''
                                }`}
                              />
                              {fieldErrors.currentLocation && (
                                <p className="text-sm text-red-500 animate-shake">{fieldErrors.currentLocation}</p>
                              )}
                            </div>
                            
                            <div className="space-y-2">
                              <Label htmlFor="alumniAchievements" className="flex items-center gap-1">
                                <TrophyIcon className="w-4 h-4 text-purple-500" />
                                Alumni Achievements <span className="text-red-500">*</span>
                              </Label>
                              <Textarea
                                id="alumniAchievements"
                                value={formData.alumniAchievements}
                                onChange={(e) => handleFieldChange('alumniAchievements', e.target.value)}
                                placeholder="Describe your achievements, career milestones, etc..."
                                rows={4}
                                className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md focus:border-purple-500 ${
                                  fieldErrors.alumniAchievements ? 'border-red-500' : ''
                                }`}
                              />
                              {fieldErrors.alumniAchievements && (
                                <p className="text-sm text-red-500 animate-shake">{fieldErrors.alumniAchievements}</p>
                              )}
                            </div>
                          </>
                        )}

                        {formData.role === 'PROFESSOR' && (
                          <>
                            <div className="space-y-2">
                              <Label htmlFor="designation" className="flex items-center gap-1">
                                Designation <span className="text-red-500">*</span>
                              </Label>
                              <Select 
                                value={formData.designation} 
                                onValueChange={(value) => handleFieldChange('designation', value)}
                              >
                                <SelectTrigger className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                                  fieldErrors.designation ? 'border-red-500' : ''
                                }`}>
                                  <SelectValue placeholder="Select designation" />
                                </SelectTrigger>
                                <SelectContent>
                                  {['Professor', 'Associate Professor', 'Assistant Professor', 'Guest Faculty', 'Visiting Professor'].map((desig) => (
                                    <SelectItem 
                                      key={desig} 
                                      value={desig}
                                      className="transition-all duration-200 hover:bg-purple-50 hover:text-purple-700"
                                    >
                                      {desig}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              {fieldErrors.designation && (
                                <p className="text-sm text-red-500 animate-shake">{fieldErrors.designation}</p>
                              )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="qualification" className="flex items-center gap-1">
                                  Qualification <span className="text-red-500">*</span>
                                </Label>
                                <Select 
                                  value={formData.qualification} 
                                  onValueChange={(value) => handleFieldChange('qualification', value)}
                                >
                                  <SelectTrigger className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                                    fieldErrors.qualification ? 'border-red-500' : ''
                                  }`}>
                                    <SelectValue placeholder="Select your qualification" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {qualifications.map((qual) => (
                                      <SelectItem 
                                        key={qual} 
                                        value={qual}
                                        className="transition-all duration-200 hover:bg-purple-50 hover:text-purple-700"
                                      >
                                        {qual}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                {fieldErrors.qualification && (
                                  <p className="text-sm text-red-500 animate-shake">{fieldErrors.qualification}</p>
                                )}
                              </div>
                              
                              <div className="space-y-2">
                                <Label htmlFor="specialization" className="flex items-center gap-1">
                                  Specialization <span className="text-red-500">*</span>
                                </Label>
                                <Select 
                                  value={formData.specialization} 
                                  onValueChange={(value) => handleFieldChange('specialization', value)}
                                >
                                  <SelectTrigger className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md ${
                                    fieldErrors.specialization ? 'border-red-500' : ''
                                  }`}>
                                    <SelectValue placeholder="Select your specialization" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {specializations.map((spec) => (
                                      <SelectItem 
                                        key={spec} 
                                        value={spec}
                                        className="transition-all duration-200 hover:bg-purple-50 hover:text-purple-700"
                                      >
                                        {spec}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                {fieldErrors.specialization && (
                                  <p className="text-sm text-red-500 animate-shake">{fieldErrors.specialization}</p>
                                )}
                              </div>
                            </div>
                            
                            <div className="space-y-2">
                              <Label htmlFor="experience" className="flex items-center gap-1">
                                <BriefcaseIcon className="w-4 h-4 text-purple-500" />
                                Experience <span className="text-red-500">*</span>
                              </Label>
                              <Textarea
                                id="experience"
                                value={formData.experience}
                                onChange={(e) => handleFieldChange('experience', e.target.value)}
                                placeholder="Describe your teaching and professional experience..."
                                rows={3}
                                className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md focus:border-purple-500 ${
                                  fieldErrors.experience ? 'border-red-500' : ''
                                }`}
                              />
                              {fieldErrors.experience && (
                                <p className="text-sm text-red-500 animate-shake">{fieldErrors.experience}</p>
                              )}
                            </div>
                            
                            <div className="space-y-2">
                              <Label htmlFor="researchInterests" className="flex items-center gap-1">
                                <BookOpenIcon className="w-4 h-4 text-purple-500" />
                                Research Interests <span className="text-red-500">*</span>
                              </Label>
                              <Textarea
                                id="researchInterests"
                                value={formData.researchInterests}
                                onChange={(e) => handleFieldChange('researchInterests', e.target.value)}
                                placeholder="Describe your research interests and areas of expertise..."
                                rows={4}
                                className={`transition-all duration-300 hover:border-purple-300 hover:shadow-md focus:border-purple-500 ${
                                  fieldErrors.researchInterests ? 'border-red-500' : ''
                                }`}
                              />
                              {fieldErrors.researchInterests && (
                                <p className="text-sm text-red-500 animate-shake">{fieldErrors.researchInterests}</p>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex space-x-4 pt-4">
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={handleBack} 
                      className="flex-1 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-lg border-purple-200 hover:border-purple-500" 
                      size="lg"
                    >
                      Back
                    </Button>
                    <Button 
                      type="button" 
                      onClick={handleNext} 
                      className="flex-1 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                      size="lg"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Creating Account...
                        </>
                      ) : (
                        <>
                          <span className="bg-gradient-to-r from-white to-white bg-clip-text text-transparent">
                            Create Account
                          </span>
                          <SparklesIcon className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="text-center space-y-6 animate-fade-in">
                  {/* Success Icon */}
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-xl animate-bounce-slow">
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-ping"></div>
                    <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-ping delay-500"></div>
                  </div>
                  
                  {/* Success Message */}
                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                      Registration Successful!
                    </h2>
                    <p className="text-muted-foreground">
                      Thank you for registering with Telugu University. Your account is pending admin approval.
                    </p>
                  </div>
                  
                  {/* Info Box */}
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 text-left backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                    <h3 className="font-medium text-green-900 dark:text-green-300 mb-2 flex items-center gap-2">
                      <BookOpenIcon className="w-4 h-4" />
                      What happens next?
                    </h3>
                    <ul className="text-sm text-green-800 dark:text-green-400 space-y-1">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                        Your registration will be reviewed by our admin team
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                        You'll receive an email once your account is approved
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                        This process typically takes 24-48 hours
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                        You can then login and access all features
                      </li>
                    </ul>
                  </div>
                  
                  {/* Go to Login Button */}
                  <Button 
                    onClick={() => navigate('/signin')} 
                    className="w-full mt-6 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                    size="lg"
                  >
                    <span className="bg-gradient-to-r from-white to-white bg-clip-text text-transparent">
                      Go to Login
                    </span>
                    <SparklesIcon className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              )}
            </form>
          </Card>
        </div>
      </div>
    </Layout>
  );
}