import { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, Search, RefreshCw, Shield, Clock, CalendarDays, Newspaper, ImageIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Layout } from '@/components/layout/Layout';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

// Import tab components
import OverviewTab from './Admin_Dashboard/OverviewTab';
import PendingTab from './Admin_Dashboard/PendingTab';
import ApprovedTab from './Admin_Dashboard/ApprovedTab';
import EventsTab from './Admin_Dashboard/EventsTab';
import NewsTab from './Admin_Dashboard/NewsTab';
import GalleryTab from './Admin_Dashboard/GalleryTab';

// Import dialog components
import UserDetailsDialog from './Admin_Dashboard/dialogs/UserDetailsDialog';
import EventDialog from './Admin_Dashboard/dialogs/EventDialog';
import NewsDialog from './Admin_Dashboard/dialogs/NewsDialog';
import GalleryDialog from './Admin_Dashboard/dialogs/GalleryDialog';
import ConfirmDialogs from './Admin_Dashboard/dialogs/ConfirmDialogs';
import ManageEventsDialog from './Admin_Dashboard/dialogs/ManageEventsDialog';

// Import types and utils
import { UserData, Event, GalleryImage, NewsArticle } from './Admin_Dashboard/types';
import { 
  transformUserData, 
  formatDateForBackend, 
  parseDateFromBackend,
  formatDisplayDate 
} from './Admin_Dashboard/utils';
import { API_BASE_URL } from '@/config/api';

// Define local types that match your requirements
interface SimpleNewsArticle {
  id?: number;
  title: string;
  description: string;
  type: string;
  postedOn?: string;
}

interface SimpleGalleryImage {
  id?: number;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  tags?: string[];
}

// Hard-coded News Data
const HARDCODED_NEWS: SimpleNewsArticle[] = [
  {
    id: 1,
    title: 'Annual Company Meeting Announcement',
    description: 'Join us for the annual company meeting where we will discuss achievements, challenges, and future plans.',
    type: 'Company',
    postedOn: '2024-01-15'
  },
  {
    id: 2,
    title: 'New Software Version Released',
    description: 'Version 2.0 of our flagship product is now available with enhanced features and improved performance.',
    type: 'Product',
    postedOn: '2024-01-10'
  },
  {
    id: 3,
    title: 'Employee Recognition Program',
    description: 'Introducing our new employee recognition program to celebrate outstanding contributions and achievements.',
    type: 'HR',
    postedOn: '2024-01-05'
  }
];

// Hard-coded Gallery Data
const HARDCODED_GALLERY: SimpleGalleryImage[] = [
  {
    id: 1,
    title: 'Team Building Event',
    description: 'Photos from our annual team building retreat in the mountains.',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=300&fit=crop',
    category: 'Event',
    tags: ['team', 'retreat', '2024']
  },
  {
    id: 2,
    title: 'Product Launch',
    description: 'Official launch of our new product line at the conference.',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w-400&h=300&fit=crop',
    category: 'Product',
    tags: ['launch', 'product', 'conference']
  },
  {
    id: 3,
    title: 'Office Renovation',
    description: 'Our newly renovated workspace designed for collaboration and innovation.',
    imageUrl: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=300&fit=crop',
    category: 'Office',
    tags: ['office', 'renovation', 'workspace']
  }
];

export default function Admin() {
  // State management
  const [pendingUsers, setPendingUsers] = useState<UserData[]>([]);
  const [approvedUsers, setApprovedUsers] = useState<UserData[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [galleryImages, setGalleryImages] = useState<SimpleGalleryImage[]>(HARDCODED_GALLERY);
  const [newsArticles, setNewsArticles] = useState<SimpleNewsArticle[]>(HARDCODED_NEWS);
  
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  
  // Dialog states
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [processingAction, setProcessingAction] = useState<string | null>(null);
  const [userToDelete, setUserToDelete] = useState<UserData | null>(null);
  const [eventToDelete, setEventToDelete] = useState<Event | null>(null);
  
  const [showUserDetails, setShowUserDetails] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showEventDeleteConfirm, setShowEventDeleteConfirm] = useState(false);
  
  // Event dialog state
  const [showEventDialog, setShowEventDialog] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [newEvent, setNewEvent] = useState({
    eventName: '',
    eventDescription: '',
    date: '',
    time: '',
    venue: ''
  });
  const [isEventSubmitting, setIsEventSubmitting] = useState(false);
  
  // Manage events dialog
  const [showManageEvents, setShowManageEvents] = useState(false);
  const [manageEventsList, setManageEventsList] = useState<Event[]>([]);
  
  // Gallery dialog state - Initialize with empty form
  const [showGalleryDialog, setShowGalleryDialog] = useState(false);
  const [editingImage, setEditingImage] = useState<SimpleGalleryImage | null>(null);
  const [newImage, setNewImage] = useState<SimpleGalleryImage>({
    title: '',
    description: '',
    imageUrl: '',
    category: 'Event',
    tags: []
  });
  
  // News dialog state - Initialize with empty form
  const [showNewsDialog, setShowNewsDialog] = useState(false);
  const [editingNews, setEditingNews] = useState<SimpleNewsArticle | null>(null);
  const [newNews, setNewNews] = useState<SimpleNewsArticle>({
    title: '',
    description: '',
    type: 'General'
  });

  const { toast } = useToast();
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchAllData();
  }, []);

  useEffect(() => {
    if (approvedUsers.length > 0) {
      localStorage.setItem('contactDirectoryUsers', JSON.stringify(approvedUsers));
    }
  }, [approvedUsers]);

  const fetchAllData = async () => {
    setIsLoading(true);
    
    try {
      const [
        pendingResponse,
        approvedResponse,
        eventsResponse
      ] = await Promise.all([
        fetch(`${API_BASE_URL}/api/admin/pending`),
        fetch(`${API_BASE_URL}/api/users`),
        fetch(`${API_BASE_URL}/api/events`)
      ]);

      // Handle pending users
      if (pendingResponse.ok) {
        const pendingData = await pendingResponse.json();
        setPendingUsers(Array.isArray(pendingData) ? pendingData.map(transformUserData) : []);
      }

      // Handle approved users
      if (approvedResponse.ok) {
        const approvedData = await approvedResponse.json();
        setApprovedUsers(Array.isArray(approvedData) ? approvedData.map(transformUserData) : []);
      }

      // Handle events
      if (eventsResponse.ok) {
        const eventsData = await eventsResponse.json();
        setEvents(eventsData);
        setManageEventsList(eventsData);
      }

      // Note: Gallery and News are hard-coded, no API calls needed
      // They remain with their initial hard-coded values

    } catch (error) {
      console.error('Error in fetchAllData:', error);
      toast({
        title: 'Connection Error',
        description: 'Could not connect to the backend server.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchAllData();
    setTimeout(() => {
      setIsRefreshing(false);
      toast({
        title: 'Data Refreshed',
        description: 'All data has been updated successfully.',
      });
    }, 800);
  };

  // User Actions
  const handleUserAction = async (userId: number, action: 'approve' | 'reject') => {
    setProcessingAction(`${action}-${userId}`);
    
    try {
      const user = pendingUsers.find(u => u.id === userId);
      if (!user) return;
      
      if (action === 'approve') {
        await fetch(`${API_BASE_URL}/api/admin/${userId}/approve`, {
          method: 'POST',
          headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        });
        
        const approvedUser: UserData = {
          ...user,
          status: 'APPROVED',
          registrationDate: new Date().toISOString()
        };
        
        setPendingUsers(prev => prev.filter(u => u.id !== userId));
        setApprovedUsers(prev => [approvedUser, ...prev]);
        
        toast({
          title: '✅ User Approved',
          description: `${user.fullName} has been approved`,
        });
      } else {
        setPendingUsers(prev => prev.filter(u => u.id !== userId));
        
        toast({
          title: 'User Rejected',
          description: `${user.fullName} has been rejected`,
        });
      }
      
    } catch (error) {
      console.error('Error processing user action:', error);
      toast({
        title: 'Action Failed',
        description: 'Failed to process user request.',
        variant: 'destructive',
      });
    } finally {
      setProcessingAction(null);
    }
  };

  const handleViewUser = (user: UserData) => {
    setSelectedUser(user);
    setShowUserDetails(true);
  };

  const handleDeleteUser = async (user: UserData) => {
    try {
      await fetch(`${API_BASE_URL}/api/users/${user.id}`, {
        method: 'DELETE',
      });

      if (user.status === 'APPROVED') {
        setApprovedUsers(prev => prev.filter(u => u.id !== user.id));
      } else {
        setPendingUsers(prev => prev.filter(u => u.id !== user.id));
      }
      
      toast({
        title: '🗑️ User Deleted',
        description: `${user.fullName} has been removed from the system`,
      });
      
      setShowDeleteConfirm(false);
      setUserToDelete(null);
      setShowUserDetails(false);
    } catch (error) {
      console.error('Error deleting user:', error);
      toast({
        title: 'Delete Failed',
        description: 'Failed to delete user.',
        variant: 'destructive',
      });
    }
  };

  // Event Actions
  const handleOpenManageEvents = () => {
    setShowManageEvents(true);
  };

  const handleEditEventFromManage = (event: Event) => {
    setShowManageEvents(false);
    setTimeout(() => {
      const eventWithParsedDate = {
        ...event,
        date: parseDateFromBackend(event.date)
      };
      setEditingEvent(eventWithParsedDate);
      setShowEventDialog(true);
    }, 100);
  };

  const handleDeleteEventFromManage = (event: Event) => {
    setEventToDelete(event);
    setShowManageEvents(false);
    setShowEventDeleteConfirm(true);
  };

  const handleSaveEvent = async () => {
    setIsEventSubmitting(true);
    try {
      const formattedDate = formatDateForBackend(editingEvent ? editingEvent.date : newEvent.date);
      
      const eventData = {
        eventName: editingEvent ? editingEvent.eventName : newEvent.eventName,
        eventDescription: editingEvent ? editingEvent.eventDescription : newEvent.eventDescription,
        date: formattedDate,
        time: editingEvent ? editingEvent.time : newEvent.time,
        venue: editingEvent ? editingEvent.venue : newEvent.venue,
      };

      const url = editingEvent 
        ? `${API_BASE_URL}/api/admin/update-event/${editingEvent.id}`
        : `${API_BASE_URL}/api/admin/add-event`;
      
      const method = editingEvent ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(eventData),
      });
      
      if (response.ok) {
        await fetchAllData();
        
        toast({
          title: `✅ Event ${editingEvent ? 'Updated' : 'Added'}`,
          description: `Event has been ${editingEvent ? 'updated' : 'created'} successfully.`,
        });
        
        setShowEventDialog(false);
        resetEventForm();
      } else {
        throw new Error(`Failed to ${editingEvent ? 'update' : 'add'} event`);
      }
    } catch (error) {
      console.error('Error saving event:', error);
      toast({
        title: `❌ ${editingEvent ? 'Update' : 'Add'} Failed`,
        description: error.message || `Failed to ${editingEvent ? 'update' : 'create'} event.`,
        variant: 'destructive',
      });
    } finally {
      setIsEventSubmitting(false);
    }
  };

  const handleDeleteEvent = async (eventId: number) => {
    try {
      await fetch(`${API_BASE_URL}/api/admin/delete-event/${eventId}`, {
        method: 'DELETE',
      });

      setEvents(prev => prev.filter(event => event.id !== eventId));
      setManageEventsList(prev => prev.filter(event => event.id !== eventId));
      setShowEventDeleteConfirm(false);
      setEventToDelete(null);
      
      toast({
        title: '🗑️ Event Deleted',
        description: 'Event has been removed successfully.',
      });
    } catch (error) {
      console.error('Error deleting event:', error);
      toast({
        title: 'Error',
        description: 'Failed to connect to server.',
        variant: 'destructive',
      });
    }
  };

  const confirmDeleteEvent = (event: Event) => {
    setEventToDelete(event);
    setShowEventDeleteConfirm(true);
  };

  // Gallery Actions - Hard-coded (no API calls needed)
  const handleSaveGalleryImage = async () => {
    try {
      if (editingImage) {
        // Update existing image
        const updatedImages = galleryImages.map(img => 
          img.id === editingImage.id ? editingImage : img
        );
        setGalleryImages(updatedImages);
        
        toast({
          title: 'Image Updated',
          description: `Image "${editingImage.title}" has been updated.`,
        });
      } else {
        // Add new image
        const newImageWithId: SimpleGalleryImage = {
          ...newImage,
          id: Date.now() // Generate unique ID
        };
        
        setGalleryImages(prev => [newImageWithId, ...prev]);
        
        toast({
          title: 'Image Added',
          description: `"${newImage.title}" has been added to gallery.`,
        });
      }
      
      setShowGalleryDialog(false);
      resetGalleryForm();
    } catch (error) {
      console.error('Error saving gallery image:', error);
      toast({
        title: 'Error',
        description: `Failed to ${editingImage ? 'update' : 'add'} image.`,
        variant: 'destructive',
      });
    }
  };

  const handleDeleteGalleryImage = async (imageId: number) => {
    try {
      setGalleryImages(prev => prev.filter(image => image.id !== imageId));
      
      toast({
        title: 'Image Deleted',
        description: 'Image has been removed from gallery.',
      });
    } catch (error) {
      console.error('Error deleting gallery image:', error);
      toast({
        title: 'Error',
        description: 'Failed to delete image.',
        variant: 'destructive',
      });
    }
  };

  // News Actions - Hard-coded (no API calls needed)
  const handleSaveNews = async () => {
    try {
      if (editingNews) {
        // Update existing news
        const updatedNews = newsArticles.map(article => 
          article.id === editingNews.id ? editingNews : article
        );
        setNewsArticles(updatedNews);
        
        toast({
          title: 'News Updated',
          description: `Article "${editingNews.title}" has been updated.`,
        });
      } else {
        // Add new news
        const newNewsWithId: SimpleNewsArticle = {
          ...newNews,
          id: Date.now(), // Generate unique ID
          postedOn: new Date().toISOString().split('T')[0] // Current date
        };
        
        setNewsArticles(prev => [newNewsWithId, ...prev]);
        
        toast({
          title: 'News Added',
          description: `"${newNews.title}" has been published.`,
        });
      }
      
      setShowNewsDialog(false);
      resetNewsForm();
    } catch (error) {
      console.error('Error saving news:', error);
      toast({
        title: 'Error',
        description: `Failed to ${editingNews ? 'update' : 'add'} news article.`,
        variant: 'destructive',
      });
    }
  };

  const handleDeleteNews = async (newsId: number) => {
    try {
      setNewsArticles(prev => prev.filter(article => article.id !== newsId));
      
      toast({
        title: 'News Deleted',
        description: 'Article has been removed successfully.',
      });
    } catch (error) {
      console.error('Error deleting news:', error);
      toast({
        title: 'Error',
        description: 'Failed to delete news article.',
        variant: 'destructive',
      });
    }
  };

  // Form reset functions
  const resetEventForm = () => {
    setNewEvent({
      eventName: '',
      eventDescription: '',
      date: '',
      time: '',
      venue: ''
    });
    setEditingEvent(null);
  };

  const resetGalleryForm = () => {
    setNewImage({
      title: '',
      description: '',
      imageUrl: '',
      category: 'Event',
      tags: []
    });
    setEditingImage(null);
  };

  const resetNewsForm = () => {
    setNewNews({
      title: '',
      description: '',
      type: 'General'
    });
    setEditingNews(null);
  };

  // Filter functions
  const filterUsers = (users: UserData[]) => 
    users.filter(user => 
      user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.department.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const filteredPendingUsers = filterUsers(pendingUsers);
  const filteredApprovedUsers = filterUsers(approvedUsers);

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
          <div className="relative">
            <div className="w-24 h-24 rounded-full border-4 border-slate-200 dark:border-slate-700 border-t-indigo-500 animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Shield className="w-12 h-12 text-indigo-500 animate-pulse" />
            </div>
          </div>
          <p className="mt-6 text-slate-600 dark:text-slate-300 text-lg">
            Loading Admin Dashboard...
          </p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div ref={pageRef} className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950">
        <div className="py-8 px-4">
          <div className="container mx-auto max-w-7xl">
            {/* Header Section */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-900/30 dark:to-indigo-800/30 mb-6">
                <Shield className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent mb-4">
                Admin Dashboard
              </h1>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button 
                  onClick={handleRefresh}
                  variant="outline" 
                  className={`gap-3 border-2 ${isRefreshing ? 'animate-pulse' : ''}`}
                  disabled={isRefreshing}
                >
                  <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                  {isRefreshing ? 'Refreshing...' : 'Refresh Data'}
                </Button>
                <div className="relative w-full sm:w-auto sm:max-w-md">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <Input
                    placeholder="Search users, events, or images..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 border-2"
                  />
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Pending Requests</p>
                      <p className="text-3xl font-bold mt-2 text-amber-500">{pendingUsers.length}</p>
                    </div>
                    <div className="p-3 rounded-full bg-amber-100 dark:bg-amber-900/30">
                      <Clock className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Approved Users</p>
                      <p className="text-3xl font-bold mt-2 text-emerald-500">{approvedUsers.length}</p>
                    </div>
                    <div className="p-3 rounded-full bg-emerald-100 dark:bg-emerald-900/30">
                      <Users className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Events</p>
                      <p className="text-3xl font-bold mt-2 text-violet-500">{events.length}</p>
                    </div>
                    <div className="p-3 rounded-full bg-violet-100 dark:bg-violet-900/30">
                      <CalendarDays className="w-6 h-6 text-violet-600 dark:text-violet-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Gallery Images</p>
                      <p className="text-3xl font-bold mt-2 text-indigo-500">{galleryImages.length}</p>
                    </div>
                    <div className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-900/30">
                      <ImageIcon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">News Articles</p>
                      <p className="text-3xl font-bold mt-2 text-blue-500">{newsArticles.length}</p>
                    </div>
                    <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/30">
                      <Newspaper className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Tabs Section */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
              <TabsList className="flex w-full justify-center space-x-2 bg-transparent p-0">
                <TabsTrigger value="overview" className="px-6 py-3">
                  <Shield className="w-4 h-4 mr-2" />
                  Overview
                </TabsTrigger>
                <TabsTrigger value="pending" className="px-6 py-3">
                  <Clock className="w-4 h-4 mr-2" />
                  Pending
                  {pendingUsers.length > 0 && (
                    <Badge className="ml-2 bg-amber-500 text-white">
                      {pendingUsers.length}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="approved" className="px-6 py-3">
                  <Users className="w-4 h-4 mr-2" />
                  Approved
                  <Badge className="ml-2 bg-emerald-500 text-white">
                    {approvedUsers.length}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger value="events" className="px-6 py-3">
                  <CalendarDays className="w-4 h-4 mr-2" />
                  Events
                  <Badge className="ml-2 bg-violet-500 text-white">
                    {events.length}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger value="news" className="px-6 py-3">
                  <Newspaper className="w-4 h-4 mr-2" />
                  News
                  <Badge className="ml-2 bg-blue-500 text-white">
                    {newsArticles.length}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger value="gallery" className="px-6 py-3">
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Gallery
                  <Badge className="ml-2 bg-indigo-500 text-white">
                    {galleryImages.length}
                  </Badge>
                </TabsTrigger>
              </TabsList>

              {/* Tab Contents */}
              <TabsContent value="overview" className="space-y-8">
                <OverviewTab
                  pendingUsers={pendingUsers}
                  approvedUsers={approvedUsers}
                  onViewUser={handleViewUser}
                />
              </TabsContent>

              <TabsContent value="pending" className="space-y-8">
                <PendingTab
                  users={filteredPendingUsers}
                  processingAction={processingAction}
                  onViewUser={handleViewUser}
                  onApproveUser={handleUserAction}
                  onRejectUser={handleUserAction}
                />
              </TabsContent>

              <TabsContent value="approved" className="space-y-8">
                <ApprovedTab
                  users={filteredApprovedUsers}
                  onViewUser={handleViewUser}
                  onDeleteUser={(user) => {
                    setUserToDelete(user);
                    setShowDeleteConfirm(true);
                  }}
                />
              </TabsContent>

              <TabsContent value="events" className="space-y-8">
                <EventsTab
                  events={events}
                  onAddEvent={() => {
                    resetEventForm();
                    setShowEventDialog(true);
                  }}
                  onEditEvent={(event) => {
                    const eventWithParsedDate = {
                      ...event,
                      date: parseDateFromBackend(event.date)
                    };
                    setEditingEvent(eventWithParsedDate);
                    setShowEventDialog(true);
                  }}
                  onDeleteEvent={confirmDeleteEvent}
                  onManageEvents={handleOpenManageEvents}
                />
              </TabsContent>

              <TabsContent value="news" className="space-y-8">
                <NewsTab
                 
                  onAddArticle={() => {
                    resetNewsForm();
                    setShowNewsDialog(true);
                  }}
                  onEditArticle={(article) => {
                    setEditingNews(article);
                    setShowNewsDialog(true);
                  }}
                 
                />
              </TabsContent>

              <TabsContent value="gallery" className="space-y-8">
                <GalleryTab
                  images={galleryImages}
                  onAddImage={() => {
                    resetGalleryForm();
                    setShowGalleryDialog(true);
                  }}
                  onEditImage={(image) => {
                    setEditingImage(image);
                    setShowGalleryDialog(true);
                  }}
                  onDeleteImage={handleDeleteGalleryImage}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Dialogs */}
        <UserDetailsDialog
          open={showUserDetails}
          onOpenChange={setShowUserDetails}
          user={selectedUser}
          onApprove={handleUserAction}
          onReject={handleUserAction}
          onDelete={(user) => {
            setUserToDelete(user);
            setShowDeleteConfirm(true);
          }}
          processingAction={processingAction}
        />

        <EventDialog
          open={showEventDialog}
          onOpenChange={setShowEventDialog}
          event={editingEvent}
          newEvent={newEvent}
          isSubmitting={isEventSubmitting}
          onSave={handleSaveEvent}
          onChange={editingEvent ? setEditingEvent : setNewEvent}
          onCancel={() => {
            setShowEventDialog(false);
            editingEvent ? setEditingEvent(null) : resetEventForm();
          }}
        />

        <NewsDialog
          open={showNewsDialog}
          onOpenChange={setShowNewsDialog}
          article={editingNews}
          newArticle={newNews}
          onSave={handleSaveNews}
          onChange={editingNews ? setEditingNews : setNewNews}
          onCancel={() => {
            setShowNewsDialog(false);
            editingNews ? setEditingNews(null) : resetNewsForm();
          }}
        />

        <GalleryDialog
          open={showGalleryDialog}
          onOpenChange={setShowGalleryDialog}
          image={editingImage}
          newImage={newImage}
          onSave={handleSaveGalleryImage}
          onChange={editingImage ? setEditingImage : setNewImage}
          onCancel={() => {
            setShowGalleryDialog(false);
            editingImage ? setEditingImage(null) : resetGalleryForm();
          }}
        />

        <ManageEventsDialog
          open={showManageEvents}
          onOpenChange={setShowManageEvents}
          events={manageEventsList}
          formatDisplayDate={formatDisplayDate}
          onEditEvent={handleEditEventFromManage}
          onDeleteEvent={handleDeleteEventFromManage}
          onAddEvent={() => {
            setShowManageEvents(false);
            setShowEventDialog(true);
          }}
        />

        <ConfirmDialogs
          userToDelete={userToDelete}
          eventToDelete={eventToDelete}
          showDeleteConfirm={showDeleteConfirm}
          showEventDeleteConfirm={showEventDeleteConfirm}
          onCloseDeleteConfirm={() => {
            setShowDeleteConfirm(false);
            setUserToDelete(null);
          }}
          onCloseEventDeleteConfirm={() => {
            setShowEventDeleteConfirm(false);
            setEventToDelete(null);
          }}
          onConfirmDeleteUser={handleDeleteUser}
          onConfirmDeleteEvent={handleDeleteEvent}
        />
      </div>
    </Layout>
  );
}