import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Image, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const galleryImages = [
  { id: 1, src: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&h=600&fit=crop', title: 'Ugadi Celebrations 2024', category: 'Festival', year: '2024' },
  { id: 2, src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop', title: 'Community Gathering', category: 'Meetup', year: '2024' },
  { id: 3, src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop', title: 'Cultural Night Performance', category: 'Event', year: '2024' },
  { id: 4, src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop', title: 'Diwali Celebrations', category: 'Festival', year: '2024' },
  { id: 5, src: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&h=600&fit=crop', title: 'Team Building Event', category: 'Activity', year: '2024' },
  { id: 6, src: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=800&h=600&fit=crop', title: 'Freshers Welcome 2024', category: 'Welcome', year: '2024' },
  { id: 7, src: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&h=600&fit=crop', title: 'Sankranti Kite Festival', category: 'Festival', year: '2023' },
  { id: 8, src: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop', title: 'Dance Competition', category: 'Competition', year: '2023' },
  { id: 9, src: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800&h=600&fit=crop', title: 'Music Night', category: 'Event', year: '2023' },
  { id: 10, src: 'https://images.unsplash.com/photo-1464047736614-af63643285bf?w=800&h=600&fit=crop', title: 'Bathukamma Festival', category: 'Festival', year: '2023' },
  { id: 11, src: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&h=600&fit=crop', title: 'Annual Day Celebration', category: 'Event', year: '2023' },
  { id: 12, src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop', title: 'Community Feast', category: 'Meetup', year: '2023' },
];

const categories = ['All', 'Festival', 'Event', 'Meetup', 'Competition', 'Activity', 'Welcome'];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const currentIndex = selectedImage ? filteredImages.findIndex(img => img.id === selectedImage.id) : -1;

  const goToPrevious = () => {
    if (currentIndex > 0) {
      setSelectedImage(filteredImages[currentIndex - 1]);
    }
  };

  const goToNext = () => {
    if (currentIndex < filteredImages.length - 1) {
      setSelectedImage(filteredImages[currentIndex + 1]);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen py-10">
        {/* Hero Section */}
        <div className="gradient-hero py-16 mb-10">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lavender/50 border border-lavender text-accent-foreground mb-6">
              <Image className="w-4 h-4" />
              <span className="text-sm font-medium">Memories</span>
            </div>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              Photo Gallery
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Relive the beautiful moments from our celebrations, events, and gatherings
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="container mx-auto px-4 mb-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActiveCategory(category)}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer shadow-soft animate-scale-in"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-primary-foreground font-medium text-sm">{image.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="secondary" className="text-xs">{image.category}</Badge>
                    <span className="text-primary-foreground/70 text-xs">{image.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-20">
              <Image className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No photos in this category yet.</p>
            </div>
          )}
        </div>
      </div>

      {/* Image Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-5xl p-0 overflow-hidden bg-background/95 backdrop-blur-md">
          {selectedImage && (
            <div className="relative">
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
              
              {/* Navigation */}
              <div className="absolute inset-y-0 left-0 flex items-center">
                <Button
                  variant="ghost"
                  size="icon"
                  className="ml-2 bg-background/50 hover:bg-background/80"
                  onClick={goToPrevious}
                  disabled={currentIndex === 0}
                >
                  <ChevronLeft className="w-6 h-6" />
                </Button>
              </div>
              <div className="absolute inset-y-0 right-0 flex items-center">
                <Button
                  variant="ghost"
                  size="icon"
                  className="mr-2 bg-background/50 hover:bg-background/80"
                  onClick={goToNext}
                  disabled={currentIndex === filteredImages.length - 1}
                >
                  <ChevronRight className="w-6 h-6" />
                </Button>
              </div>

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-foreground/90 to-transparent">
                <h3 className="text-primary-foreground font-heading text-xl font-semibold">
                  {selectedImage.title}
                </h3>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="secondary">{selectedImage.category}</Badge>
                  <span className="text-primary-foreground/70 text-sm">{selectedImage.year}</span>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Gallery;
