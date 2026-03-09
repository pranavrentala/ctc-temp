import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Plus, Trash2, Upload, X } from "lucide-react";
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { API_BASE_URL } from '@/config/api';

interface GalleryImage {
  id: number;
  src: string;
  title: string;
  category: string;
  createdAt?: string;
}

// Sample images (will be replaced by backend data)
const sampleImages = [
  { id: 1, src: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1200&h=800&fit=crop", title: "Ugadi Celebrations 2024", category: "Festival" },
  { id: 2, src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&h=800&fit=crop", title: "Community Gathering", category: "Meetup" },
  { id: 3, src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=800&fit=crop", title: "Cultural Night", category: "Event" },
  { id: 4, src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&h=800&fit=crop", title: "Diwali Celebrations", category: "Festival" },
  { id: 5, src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1200&h=800&fit=crop", title: "Team Building Event", category: "Activity" },
  { id: 6, src: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=1200&h=800&fit=crop", title: "Freshers Welcome", category: "Welcome" },
];

export const GallerySection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>(sampleImages);
  const [isLoading, setIsLoading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const { toast } = useToast();

  // Upload form state
  const [newImage, setNewImage] = useState({
    title: "",
    category: "",
    imageUrl: "",
    imageFile: null as File | null,
  });

  // Create extended array with clones for infinite loop
  const extendedImages = galleryImages.length > 0 ? [
    galleryImages[galleryImages.length - 1], // Clone last image at start
    ...galleryImages,
    galleryImages[0], // Clone first image at end
  ] : [];

  // Check if user is admin
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    setIsAdmin(['CHAIRMAN', 'ADMIN'].includes(user.role));
  }, []);

  // Check for mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Handle infinite loop reset
  useEffect(() => {
    if (galleryImages.length === 0) return;
    
    if (currentIndex === 0) {
      // At cloned last image, jump to real last image
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(galleryImages.length);
        setTimeout(() => setIsTransitioning(true), 50);
      }, 1000);
      return () => clearTimeout(timeout);
    } else if (currentIndex === galleryImages.length + 1) {
      // At cloned first image, jump to real first image
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(1);
        setTimeout(() => setIsTransitioning(true), 50);
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, galleryImages.length]);

  // Auto Slide every 4 seconds
  useEffect(() => {
    if (galleryImages.length === 0) return;
    
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setCurrentIndex(prev => prev + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, [galleryImages.length]);

  const prevImage = () => {
    if (galleryImages.length === 0) return;
    setIsTransitioning(true);
    setCurrentIndex(prev => prev - 1);
    setActiveImage(null); // Reset active image when changing slides
  };

  const nextImage = () => {
    if (galleryImages.length === 0) return;
    setIsTransitioning(true);
    setCurrentIndex(prev => prev + 1);
    setActiveImage(null); // Reset active image when changing slides
  };

  // Handle image tap/click for mobile
  const handleImageTap = (imgId: number) => {
    if (isMobile) {
      setActiveImage(activeImage === imgId ? null : imgId);
    }
  };

  // Mock upload function for now
  const handleUploadImage = async () => {
    if (!newImage.title.trim() || !newImage.category.trim()) {
      toast({
        title: 'Error',
        description: 'Please fill all required fields',
        variant: 'destructive',
      });
      return;
    }

    setUploading(true);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For now, add locally
      const newId = Math.max(...galleryImages.map(img => img.id)) + 1;
      const uploadedImage: GalleryImage = {
        id: newId,
        src: newImage.imageUrl || 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&h=800&fit=crop',
        title: newImage.title,
        category: newImage.category,
        createdAt: new Date().toISOString(),
      };
      
      setGalleryImages(prev => [...prev, uploadedImage]);
      
      toast({
        title: 'Success',
        description: 'Image added successfully (demo mode)',
      });

      // Reset form
      setNewImage({
        title: "",
        category: "",
        imageUrl: "",
        imageFile: null,
      });
      setShowUploadModal(false);
      
    } catch (error) {
      console.error('Error uploading image:', error);
      toast({
        title: 'Upload Failed',
        description: 'Failed to upload image. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setUploading(false);
    }
  };

  // Mock delete function for now
  const handleDeleteImage = async (id: number) => {
    if (!confirm('Are you sure you want to delete this image?')) return;

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // For now, delete locally
      setGalleryImages(prev => prev.filter(img => img.id !== id));
      
      toast({
        title: 'Success',
        description: 'Image deleted successfully (demo mode)',
      });
    } catch (error) {
      console.error('Error deleting image:', error);
      toast({
        title: 'Delete Failed',
        description: 'Failed to delete image. Please try again.',
        variant: 'destructive',
      });
    }
  };

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({
          title: 'Invalid File',
          description: 'Please select an image file',
          variant: 'destructive',
        });
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: 'File Too Large',
          description: 'Image must be less than 5MB',
          variant: 'destructive',
        });
        return;
      }

      setNewImage(prev => ({ ...prev, imageFile: file, imageUrl: "" }));
      
      // Show preview for demo
      toast({
        title: 'File Selected',
        description: `${file.name} selected (demo mode)`,
      });
    }
  };

  if (isLoading) {
    return (
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading gallery...</p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      id="gallery"
      className={`py-8 md:py-20 bg-background border border-background transition-all duration-500 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto px-4">
        {/* Header - Centered */}
        <div className="flex flex-col items-center justify-center mb-6 md:mb-10 gap-4">
          <div className="text-center">
            <h2 className="text-2xl md:text-4xl font-heading font-bold mb-2">Our Gallery</h2>
            <p className="text-sm md:text-base text-muted-foreground">
              Relive our celebrations and events 
            </p>
          </div>
          
          {isAdmin && (
            <Dialog open={showUploadModal} onOpenChange={setShowUploadModal}>
              <DialogTrigger asChild>
                <Button className="flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Add Image
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Upload Gallery Image</DialogTitle>
                  <p className="text-sm text-muted-foreground">Demo Mode - Changes are local</p>
                </DialogHeader>
                
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Image Title *</Label>
                    <Input
                      id="title"
                      placeholder="Enter image title"
                      value={newImage.title}
                      onChange={(e) => setNewImage(prev => ({ ...prev, title: e.target.value }))}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select
                      value={newImage.category}
                      onValueChange={(value) => setNewImage(prev => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Festival">Festival</SelectItem>
                        <SelectItem value="Event">Event</SelectItem>
                        <SelectItem value="Meetup">Meetup</SelectItem>
                        <SelectItem value="Activity">Activity</SelectItem>
                        <SelectItem value="Welcome">Welcome</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="imageUrl">Image URL *</Label>
                    <Input
                      id="imageUrl"
                      placeholder="https://example.com/image.jpg"
                      value={newImage.imageUrl}
                      onChange={(e) => setNewImage(prev => ({ 
                        ...prev, 
                        imageUrl: e.target.value,
                        imageFile: null 
                      }))}
                    />
                    <p className="text-xs text-muted-foreground">
                      Use any image URL for demo (e.g., Unsplash URL)
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="imageFile">Or Upload Image File (Max 5MB)</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="imageFile"
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                      />
                      {newImage.imageFile && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setNewImage(prev => ({ ...prev, imageFile: null }))}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      File upload is in demo mode
                    </p>
                  </div>
                  
                  <Button 
                    onClick={handleUploadImage} 
                    disabled={uploading || !newImage.title || !newImage.category || (!newImage.imageUrl && !newImage.imageFile)}
                    className="w-full"
                  >
                    {uploading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Add Image (Demo)
                      </>
                    )}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Gallery Content */}
        {galleryImages.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 flex items-center justify-center">
              <Plus className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              No gallery images yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {isAdmin 
                ? 'Add the first image using the "Add Image" button'
                : 'Check back soon for gallery updates'
              }
            </p>
          </div>
        ) : (
          <>
            {/* Slide Container */}
            <div className="relative max-w-5xl mx-auto rounded-xl overflow-hidden shadow-2xl h-[300px] sm:h-[400px] md:h-[520px] transform transition-all duration-300 hover:shadow-3xl">
              {/* Inner glow shadow for depth */}
              <div className="absolute inset-0 rounded-xl shadow-[inset_0_0_30px_rgba(0,0,0,0.2)] z-10 pointer-events-none"></div>
              
              <div 
                className="relative w-full h-full flex ease-in-out"
                style={{ 
                  transform: `translateX(-${currentIndex * 100}%)`,
                  transition: isTransitioning ? 'transform 1000ms' : 'none'
                }}
              >
                {extendedImages.map((img, idx) => (
                  <div 
                    key={`${img.id}-${idx}`} 
                    className="flex-shrink-0 w-full h-full relative group"
                    onClick={() => handleImageTap(img.id)}
                  >
                    {/* Image Container */}
                    <div className="relative w-full h-full overflow-hidden">
                      <img
                        src={img.src}
                        alt={img.title}
                        className={`w-full h-full object-cover transition-all duration-700 ease-in-out ${
                          isMobile ? 'object-contain' : 'object-cover'
                        } ${
                          // Different zoom conditions for mobile vs desktop
                          isMobile 
                            ? (activeImage === img.id ? 'scale-110 brightness-110' : '')
                            : 'group-hover:scale-110 group-hover:brightness-110'
                        }`}
                        loading="lazy"
                      />
                      {/* Overlay - Different opacity for mobile active state */}
                      <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-500 ${
                        isMobile
                          ? (activeImage === img.id ? 'opacity-80' : 'opacity-60')
                          : 'opacity-60 group-hover:opacity-80'
                      }`}></div>
                      
                      {/* Delete button for admin - Different visibility for mobile */}
                      {isAdmin && (
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteImage(img.id);
                          }}
                          className={`absolute top-4 right-4 z-30 transition-opacity duration-300 ${
                            isMobile
                              ? (activeImage === img.id ? 'opacity-100' : 'opacity-0')
                              : 'opacity-0 group-hover:opacity-100'
                          }`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                    
                    <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/90 via-black/70 to-transparent z-20">
                      <h3 className={`text-white text-lg md:text-2xl font-semibold transform transition-all duration-500 ${
                        isMobile
                          ? (activeImage === img.id ? 'translate-y-[-4px]' : '')
                          : 'group-hover:translate-y-[-4px]'
                      }`}>
                        {img.title}
                      </h3>
                      <div className="flex items-center justify-between">
                        <p className={`text-white/80 text-sm md:text-base mt-1 transform transition-all duration-500 ${
                          isMobile
                            ? (activeImage === img.id ? 'text-white translate-y-[-2px]' : '')
                            : 'group-hover:text-white group-hover:translate-y-[-2px]'
                        }`}>
                          {img.category}
                        </p>
                        {img.createdAt && (
                          <span className="text-white/60 text-xs">
                            {new Date(img.createdAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* Hover indicator - Different for mobile */}
                    <div className={`absolute inset-0 border-2 transition-all duration-500 rounded-xl pointer-events-none z-30 ${
                      isMobile
                        ? (activeImage === img.id ? 'border-white/30' : 'border-transparent')
                        : 'border-transparent group-hover:border-white/30'
                    }`}></div>
                  </div>
                ))}
              </div>

              {/* Left Arrow */}
              <button 
                onClick={prevImage} 
                className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-30 p-2 md:p-4 text-white hover:scale-110 md:hover:scale-125 transition-all duration-300"
              >
                <ChevronLeft className="w-5 h-5 md:w-7 md:h-7" />
              </button>

              {/* Right Arrow */}
              <button 
                onClick={nextImage} 
                className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-30 p-2 md:p-4 text-white hover:scale-110 md:hover:scale-125 transition-all duration-300"
              >
                <ChevronRight className="w-5 h-5 md:w-7 md:h-7" />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};