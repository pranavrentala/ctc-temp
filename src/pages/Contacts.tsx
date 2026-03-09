import { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Instagram, Twitter, Facebook, Globe, Youtube, X, GraduationCap, Briefcase, Building2, EyeOff, ExternalLink, Search } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';

interface SocialLinks {
  linkedin?: string;
  github?: string;
  instagram?: string;
  twitter?: string;
  facebook?: string;
  portfolio?: string;
  youtube?: string;
}

interface Contact {
  id: string;
  name: string;
  preferredName?: string;
  email: string;
  phone: string;
  photoUrl?: string;
  bannerUrl?: string;
  role: 'STUDENT' | 'ALUMNI' | 'PROFESSOR' | 'FACULTY' | 'ADMIN';
  department: string;
  bio?: string;
  
  address?: {
    city?: string;
    state?: string;
    district?: string;
  };
  
  socialLinks?: SocialLinks;
  
  currentYear?: number;
  rollNo?: string;
  course?: string;
  
  graduationYear?: number;
  currentStatus?: string;
  currentCompany?: string;
  
  designation?: string;
  specialization?: string;
}

import { API_BASE_URL } from '@/config/api';

export default function Contacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser');
    setIsAuthenticated(!!currentUser);
    
    fetchContacts();
    
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        setSelectedContact(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchContacts = async () => {
    setLoading(true);
    try {
      // Fetch from approved users endpoint
      const response = await fetch(`${API_BASE_URL}/api/users`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Approved users from API:', data);
        
        // Transform API data to Contact interface
        const transformedContacts: Contact[] = Array.isArray(data) 
          ? data.map((user: any) => ({
              id: user.id?.toString() || user.userId?.toString() || Date.now().toString(),
              name: user.fullName || user.name || `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Unknown User',
              preferredName: user.preferredName || user.username,
              email: user.email || 'No email provided',
              phone: user.phone || user.phoneNumber || user.mobile || 'Not provided',
              photoUrl: user.profilePicture || user.photoUrl || user.avatar,
              bannerUrl: user.bannerUrl,
              role: (user.userType || user.role || 'STUDENT').toUpperCase() as Contact['role'],
              department: user.department || user.branch || user.field || 'General',
              bio: user.bio || user.description || user.about,
              address: {
                city: user.city || user.address?.city,
                state: user.state || user.address?.state,
                district: user.district || user.address?.district
              },
              socialLinks: {
                linkedin: user.linkedin || user.socialLinks?.linkedin,
                github: user.github || user.socialLinks?.github,
                instagram: user.instagram || user.socialLinks?.instagram,
                twitter: user.twitter || user.socialLinks?.twitter,
                facebook: user.facebook || user.socialLinks?.facebook,
                portfolio: user.portfolio || user.socialLinks?.portfolio,
                youtube: user.youtube || user.socialLinks?.youtube
              },
              currentYear: user.year || user.currentYear,
              rollNo: user.rollNo || user.rollNumber,
              course: user.course,
              graduationYear: user.graduationYear,
              currentStatus: user.currentStatus,
              currentCompany: user.company || user.currentCompany,
              designation: user.designation || user.position,
              specialization: user.specialization
            }))
          : [];
        
        setContacts(transformedContacts);
      } else {
        console.error('Failed to fetch approved users:', response.status);
        // Try to load from localStorage as fallback
        const savedUsers = localStorage.getItem('contactDirectoryUsers');
        if (savedUsers) {
          try {
            setContacts(JSON.parse(savedUsers));
          } catch (error) {
            console.error('Error loading saved users:', error);
          }
        }
      }
    } catch (error) {
      console.error('Error fetching contacts:', error);
      // Load from localStorage on error
      const savedUsers = localStorage.getItem('contactDirectoryUsers');
      if (savedUsers) {
        try {
          setContacts(JSON.parse(savedUsers));
        } catch (error) {
          console.error('Error loading saved users:', error);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  // Departments for filter
  const departments = ['all', ...Array.from(new Set(contacts.map((c) => c.department)))];

  // Filter contacts
  const filteredContacts = contacts.filter((contact) => {
    const matchesSearch = 
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.preferredName?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = selectedDept === 'all' || contact.department === selectedDept;
    const matchesType = selectedType === 'all' || contact.role.toLowerCase() === selectedType.toLowerCase();
    return matchesSearch && matchesDept && matchesType;
  });

  const getLocation = (contact: Contact) => {
    const parts = [];
    if (contact.address?.city) parts.push(contact.address.city);
    if (contact.address?.district) parts.push(contact.address.district);
    if (contact.address?.state) parts.push(contact.address.state);
    return parts.join(', ') || 'Location not specified';
  };

  const getStudyDetails = (contact: Contact) => {
    // Use switch case for better type safety
    switch (contact.role) {
      case 'STUDENT':
        return {
          primary: contact.department,
          secondary: `${contact.course || ''} • Year ${contact.currentYear || 'N/A'}`,
          details: `Roll No: ${contact.rollNo || 'N/A'} • ${contact.course || 'N/A'}`
        };
      case 'ALUMNI':
        return {
          primary: contact.department,
          secondary: `Graduated ${contact.graduationYear || 'N/A'}`,
          details: `Current: ${contact.currentStatus || 'N/A'}${contact.currentCompany ? ` at ${contact.currentCompany}` : ''}`
        };
      case 'PROFESSOR':
      case 'FACULTY':
        return {
          primary: contact.department,
          secondary: contact.designation || 'Professor',
          details: contact.specialization || 'Specialization not specified'
        };
      default:
        return { 
          primary: contact.department, 
          secondary: '',
          details: ''
        };
    }
  };

  const getRoleInfo = (role: string) => {
    switch (role) {
      case 'STUDENT':
        return { 
          icon: <GraduationCap className="h-3.5 w-3.5" />, 
          gradient: 'from-blue-400 to-blue-300',
          text: 'text-blue-500',
          bg: 'bg-blue-50',
          darkGradient: 'from-blue-500 to-blue-600',
          darkText: 'text-blue-400'
        };
      case 'ALUMNI':
        return { 
          icon: <Briefcase className="h-3.5 w-3.5" />, 
          gradient: 'from-emerald-400 to-green-300',
          text: 'text-emerald-600',
          bg: 'bg-emerald-50',
          darkGradient: 'from-emerald-500 to-green-600',
          darkText: 'text-emerald-400'
        };
      case 'PROFESSOR':
      case 'FACULTY':
        return { 
          icon: <Building2 className="h-3.5 w-3.5" />, 
          gradient: 'from-purple-400 to-violet-300',
          text: 'text-purple-600',
          bg: 'bg-purple-50',
          darkGradient: 'from-purple-500 to-violet-600',
          darkText: 'text-purple-400'
        };
      default:
        return { 
          icon: null, 
          gradient: 'from-gray-400 to-gray-300',
          text: 'text-gray-600',
          bg: 'bg-gray-50',
          darkGradient: 'from-gray-600 to-gray-700',
          darkText: 'text-gray-400'
        };
    }
  };

  const SocialIcon = ({ type, url }: { type: keyof SocialLinks; url?: string }) => {
    if (!url) return null;

    const iconConfig = {
      linkedin: { icon: Linkedin },
      github: { icon: Github },
      instagram: { icon: Instagram },
      twitter: { icon: Twitter },
      facebook: { icon: Facebook },
      portfolio: { icon: Globe },
      youtube: { icon: Youtube },
    };

    const Icon = iconConfig[type].icon;

    return (
      <a
        href={url.startsWith('http') ? url : `https://${url}`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative p-3 rounded-xl backdrop-blur-sm border transition-all duration-300 hover:scale-125 hover:-translate-y-1 bg-white/5 dark:bg-gray-800/50 border-gray-300/50 dark:border-gray-700/50 hover:border-blue-400/50 dark:hover:border-blue-500/50"
        onClick={(e) => e.stopPropagation()}
      >
        <Icon className="h-5 w-5 relative z-10 transition-colors duration-300 text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400" />
      </a>
    );
  };

  const getPhoneDisplay = (phone: string) => {
    if (isAuthenticated) {
      return phone;
    }
    return 'XXX-XXX-XXXX';
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-900">
        
        <div className="py-16 px-4">
          <div className="container mx-auto max-w-7xl">
            {/* Header */}
            <div className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 text-gray-900 dark:text-white">
                Contact Directory
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Connect with students, alumni, and professors in our community
              </p>
            </div>

            {/* Filters Section */}
            <div className="mb-12">
              <div className="p-6 rounded-2xl backdrop-blur-sm border bg-white/80 dark:bg-gray-800/50 border-gray-200/50 dark:border-gray-700/50">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
                  <div className="w-1 h-6 rounded-full bg-gradient-to-b from-blue-500 to-blue-400 dark:from-blue-400 dark:to-blue-500"></div>
                  Search & Filter Contacts
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Search by Name
                    </label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Type name to search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-5 py-3.5 pl-10 backdrop-blur-md border rounded-xl transition-all duration-300 bg-white dark:bg-gray-800/50 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-blue-500/50 dark:focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/30 dark:focus:ring-blue-400/30 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Filter by Type
                    </label>
                    <div className="relative">
                      <select
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                        className="w-full px-5 py-3.5 backdrop-blur-md border rounded-xl transition-all duration-300 appearance-none bg-white dark:bg-gray-800/50 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white focus:border-blue-500/50 dark:focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/30 dark:focus:ring-blue-400/30 focus:outline-none cursor-pointer"
                      >
                        <option value="all">All Types</option>
                        <option value="student">🎓 Students</option>
                        <option value="alumni">👨‍🎓 Alumni</option>
                        <option value="professor">👨‍🏫 Professors</option>
                        <option value="faculty">👨‍🏫 Faculty</option>
                      </select>
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-blue-500 dark:text-blue-400">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Filter by Department
                    </label>
                    <div className="relative">
                      <select
                        value={selectedDept}
                        onChange={(e) => setSelectedDept(e.target.value)}
                        className="w-full px-5 py-3.5 backdrop-blur-md border rounded-xl transition-all duration-300 appearance-none bg-white dark:bg-gray-800/50 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white focus:border-blue-500/50 dark:focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/30 dark:focus:ring-blue-400/30 focus:outline-none cursor-pointer"
                      >
                        {departments.map((dept) => (
                          <option key={dept} value={dept}>
                            {dept === 'all' ? '🏢 All Departments' : `🏛️ ${dept}`}
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-blue-500 dark:text-blue-400">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Active Filters Display */}
                {(searchQuery || selectedType !== 'all' || selectedDept !== 'all') && (
                  <div className="mt-4 pt-4 border-t border-gray-300/50 dark:border-gray-700/50">
                    <div className="flex flex-wrap gap-2">
                      {searchQuery && (
                        <span className="px-3 py-1.5 rounded-full text-sm font-medium bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300 border border-blue-500/30 dark:border-blue-500/30">
                          Search: "{searchQuery}"
                        </span>
                      )}
                      {selectedType !== 'all' && (
                        <span className="px-3 py-1.5 rounded-full text-sm font-medium bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-300 border border-purple-500/30 dark:border-purple-500/30">
                          Type: {selectedType.charAt(0).toUpperCase() + selectedType.slice(1)}
                        </span>
                      )}
                      {selectedDept !== 'all' && (
                        <span className="px-3 py-1.5 rounded-full text-sm font-medium bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-500/30 dark:border-emerald-500/30">
                          Department: {selectedDept}
                        </span>
                      )}
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setSelectedType('all');
                          setSelectedDept('all');
                        }}
                        className="px-3 py-1.5 rounded-full text-sm font-medium bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 border border-gray-300 dark:border-gray-600"
                      >
                        Clear All
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="text-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                <p className="text-gray-600 dark:text-gray-400">Loading contacts...</p>
              </div>
            )}

            {/* Contacts Grid */}
            {!loading && filteredContacts.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredContacts.map((contact) => {
                  const details = getStudyDetails(contact);
                  const roleInfo = getRoleInfo(contact.role);
                  
                  return (
                    <div
                      key={contact.id}
                      className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.02] border shadow-xl hover:shadow-2xl bg-white dark:bg-gray-800/80 backdrop-blur-lg border-gray-200 dark:border-gray-700 hover:border-blue-400/50 dark:hover:border-blue-500/50"
                      onClick={() => setSelectedContact(contact)}
                    >
                      {/* Background Glow Effect */}
                      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-blue-500/10 via-transparent to-blue-500/10 dark:from-blue-500/20 dark:to-blue-500/20"></div>

                      {/* Banner Image */}
                      <div className="relative h-32 overflow-hidden">
                        {contact.bannerUrl ? (
                          <img
                            src={contact.bannerUrl}
                            alt="Banner"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                        ) : (
                          <div className={`w-full h-full bg-gradient-to-br ${roleInfo.gradient} dark:${roleInfo.darkGradient} opacity-80 group-hover:opacity-100 transition-opacity duration-500`}></div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/90 dark:to-gray-900/90"></div>
                        
                        {/* Role Badge */}
                        <div className={`absolute top-4 right-4 flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md shadow-lg bg-gradient-to-r ${roleInfo.gradient} dark:${roleInfo.darkGradient}`}>
                          {roleInfo.icon}
                          <span className="text-xs font-semibold text-white">{contact.role}</span>
                        </div>
                      </div>

                      {/* Profile Picture */}
                      <div className="relative flex justify-center -mt-16 mb-6">
                        {contact.photoUrl ? (
                          <img
                            src={contact.photoUrl}
                            alt={contact.name}
                            className="w-32 h-32 rounded-full overflow-hidden ring-4 group-hover:ring-opacity-50 transition-all duration-500 shadow-xl group-hover:shadow-2xl ring-white dark:ring-gray-900 group-hover:ring-blue-400/50 dark:group-hover:ring-blue-500/50"
                          />
                        ) : (
                          <div className="w-32 h-32 rounded-full overflow-hidden ring-4 group-hover:ring-opacity-50 transition-all duration-500 shadow-xl group-hover:shadow-2xl ring-white dark:ring-gray-900 group-hover:ring-blue-400/50 dark:group-hover:ring-blue-500/50 flex items-center justify-center bg-gradient-to-br from-blue-400 to-blue-300 text-white text-2xl font-bold">
                            {getInitials(contact.name)}
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="px-6 pb-6 space-y-5">
                        {/* Name */}
                        <div className="text-center">
                          <h3 className="font-bold text-xl truncate mb-2 group-hover:underline decoration-2 underline-offset-4 transition-colors duration-300 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                            {contact.preferredName || contact.name}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {details.secondary}
                          </p>
                        </div>

                        {/* Department Tag */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg backdrop-blur-sm border transition-all duration-300 mx-auto bg-blue-50/80 dark:bg-white/5 border-blue-200 dark:border-white/10 group-hover:border-blue-400/50 dark:group-hover:border-blue-400/30">
                          <div className="w-2 h-2 rounded-full animate-pulse bg-blue-500 dark:bg-blue-400"></div>
                          <p className="text-sm font-medium truncate text-blue-600 dark:text-blue-400">
                            {details.primary}
                          </p>
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-3">
                          {/* Email */}
                          <div className="flex items-center gap-3">
                            <Mail className="h-4 w-4 flex-shrink-0 text-gray-600 dark:text-gray-400 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors duration-300" />
                            <p className="text-sm truncate text-gray-600 dark:text-gray-400">
                              {contact.email}
                            </p>
                          </div>

                          {/* Phone - Protected */}
                          <div className="flex items-center gap-3">
                            <Phone className="h-4 w-4 flex-shrink-0 text-gray-600 dark:text-gray-400 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors duration-300" />
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                {getPhoneDisplay(contact.phone)}
                              </span>
                              {!isAuthenticated && (
                                <EyeOff className="h-3 w-3 text-gray-500 dark:text-gray-500" />
                              )}
                            </div>
                          </div>

                          {/* Location */}
                          <div className="flex items-center gap-3">
                            <MapPin className="h-4 w-4 flex-shrink-0 text-gray-600 dark:text-gray-400 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors duration-300" />
                            <p className="text-sm truncate text-gray-600 dark:text-gray-400">
                              {getLocation(contact)}
                            </p>
                          </div>
                        </div>

                        {/* Divider */}
                        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent"></div>

                        {/* View Details Button */}
                        <div className="text-center">
                          <button className="px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition-colors duration-300 flex items-center gap-2 mx-auto">
                            <ExternalLink className="h-4 w-4" />
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* No Results */}
            {!loading && filteredContacts.length === 0 && (
              <div className="text-center py-20">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center bg-gray-100 dark:bg-white/5 backdrop-blur-sm">
                  <svg className="w-12 h-12 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  No contacts found matching your criteria
                </p>
                <p className="text-sm mt-2 text-gray-500 dark:text-gray-500">
                  Try adjusting your search or filters
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Contact Detail Modal */}
        {selectedContact && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div 
              ref={modalRef}
              className="relative w-full max-w-2xl rounded-2xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedContact(null)}
                className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Banner */}
              <div className="relative h-48 overflow-hidden">
                {selectedContact.bannerUrl ? (
                  <img
                    src={selectedContact.bannerUrl}
                    alt="Banner"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${getRoleInfo(selectedContact.role).gradient} opacity-90`}></div>
                )}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/90 dark:to-gray-900/90"></div>
              </div>

              {/* Profile Image */}
              <div className="relative flex justify-center -mt-20 mb-6">
                {selectedContact.photoUrl ? (
                  <img
                    src={selectedContact.photoUrl}
                    alt={selectedContact.name}
                    className="w-40 h-40 rounded-full overflow-hidden ring-4 shadow-2xl ring-white dark:ring-gray-900"
                  />
                ) : (
                  <div className="w-40 h-40 rounded-full overflow-hidden ring-4 shadow-2xl ring-white dark:ring-gray-900 flex items-center justify-center bg-gradient-to-br from-blue-400 to-blue-300 text-white text-3xl font-bold">
                    {getInitials(selectedContact.name)}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="px-8 pb-8 space-y-6">
                {/* Name and Role */}
                <div className="text-center">
                  <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">
                    {selectedContact.preferredName || selectedContact.name}
                  </h2>
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm border ${getRoleInfo(selectedContact.role).bg} border-gray-200 dark:border-gray-700`}>
                    {getRoleInfo(selectedContact.role).icon}
                    <span className={`text-sm font-medium ${getRoleInfo(selectedContact.role).text}`}>
                      {selectedContact.role}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Department</h3>
                      <p className="text-gray-900 dark:text-white">{selectedContact.department}</p>
                    </div>
                    
                    {selectedContact.role === 'STUDENT' && (
                      <>
                        <div>
                          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Course</h3>
                          <p className="text-gray-900 dark:text-white">{selectedContact.course || 'N/A'}</p>
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Year</h3>
                          <p className="text-gray-900 dark:text-white">{selectedContact.currentYear || 'N/A'}</p>
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Roll No</h3>
                          <p className="text-gray-900 dark:text-white">{selectedContact.rollNo || 'N/A'}</p>
                        </div>
                      </>
                    )}

                    {(selectedContact.role === 'ALUMNI') && (
                      <>
                        <div>
                          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Graduation Year</h3>
                          <p className="text-gray-900 dark:text-white">{selectedContact.graduationYear || 'N/A'}</p>
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Current Status</h3>
                          <p className="text-gray-900 dark:text-white">{selectedContact.currentStatus || 'N/A'}</p>
                        </div>
                        {selectedContact.currentCompany && (
                          <div>
                            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Company</h3>
                            <p className="text-gray-900 dark:text-white">{selectedContact.currentCompany}</p>
                          </div>
                        )}
                      </>
                    )}

                    {(selectedContact.role === 'PROFESSOR' || selectedContact.role === 'FACULTY') && (
                      <>
                        <div>
                          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Designation</h3>
                          <p className="text-gray-900 dark:text-white">{selectedContact.designation || 'Professor'}</p>
                        </div>
                        {selectedContact.specialization && (
                          <div>
                            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Specialization</h3>
                            <p className="text-gray-900 dark:text-white">{selectedContact.specialization}</p>
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Contact Information</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <Mail className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                          <a href={`mailto:${selectedContact.email}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                            {selectedContact.email}
                          </a>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                          <span className="text-gray-900 dark:text-white">
                            {getPhoneDisplay(selectedContact.phone)}
                            {!isAuthenticated && <EyeOff className="h-3 w-3 inline ml-2 text-gray-500" />}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <MapPin className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                          <span className="text-gray-900 dark:text-white">
                            {getLocation(selectedContact)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {selectedContact.bio && (
                      <div>
                        <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Bio</h3>
                        <p className="text-gray-900 dark:text-white text-sm">{selectedContact.bio}</p>
                      </div>
                    )}

                    {selectedContact.socialLinks && Object.values(selectedContact.socialLinks).some(link => link) && (
                      <div>
                        <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3">Social Links</h3>
                        <div className="flex items-center gap-3 flex-wrap">
                          <SocialIcon type="linkedin" url={selectedContact.socialLinks.linkedin} />
                          <SocialIcon type="github" url={selectedContact.socialLinks.github} />
                          <SocialIcon type="instagram" url={selectedContact.socialLinks.instagram} />
                          <SocialIcon type="twitter" url={selectedContact.socialLinks.twitter} />
                          <SocialIcon type="facebook" url={selectedContact.socialLinks.facebook} />
                          <SocialIcon type="portfolio" url={selectedContact.socialLinks.portfolio} />
                          <SocialIcon type="youtube" url={selectedContact.socialLinks.youtube} />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}