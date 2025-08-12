import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight, Camera, Mail, User } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

interface GalleryImageProps {
  src: string;
  alt: string;
  className?: string;
}

const GalleryImage = ({ src, alt, className }: GalleryImageProps) => {
  return (
    <div className={cn("overflow-hidden rounded-md group", className)}>
      <img 
        src={src} 
        alt={alt} 
        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110" 
      />
    </div>
  );
};

// Sample gallery images - these would be replaced with your actual photography work
const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05",
    alt: "Landscape photography of mountains at sunset",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    alt: "Forest photography with sunlight streaming through trees",
  },
  {
    src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    alt: "Mountain landscape with reflection in lake",
  },
  {
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    alt: "Aerial view of forest and mountains",
  },
  {
    src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    alt: "Mountain range photography",
    className: "md:col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d",
    alt: "Forest pathway",
  },
];

export default function PhotographyPortfolio() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Categories would be customized to match your photography focus areas
  const categories = [
    { id: "all", label: "All" },
    { id: "nature", label: "Nature" },
    { id: "portraits", label: "Portraits" },
    { id: "urban", label: "Urban" },
    { id: "events", label: "Events" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container flex items-center justify-between h-16 px-4 md:px-6">
          <Link to="/" className="font-bold text-xl flex items-center gap-2">
            <Camera className="h-5 w-5" />
            <span>PhotoPortfolio</span>
          </Link>
          <nav className="hidden md:flex gap-6">
            <a href="#home" className="text-sm font-medium hover:underline underline-offset-4">Home</a>
            <a href="#gallery" className="text-sm font-medium hover:underline underline-offset-4">Gallery</a>
            <a href="#about" className="text-sm font-medium hover:underline underline-offset-4">About</a>
            <a href="#contact" className="text-sm font-medium hover:underline underline-offset-4">Contact</a>
          </nav>
          <Button variant="ghost" size="icon" className="md:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1500051638674-ff996a0ec29e" 
            alt="Hero background - photography" 
            className="w-full h-full object-cover brightness-50" 
          />
        </div>
        <div className="container relative z-10 px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Capturing Moments That Last Forever</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8">Professional photography that tells your story through a creative lens</p>
          <Button asChild size="lg" className="rounded-full">
            <a href="#gallery">
              View Gallery
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">My Portfolio</h2>
            <p className="text-muted-foreground max-w-2xl">
              Browse through my collection of photography work showcasing various styles and subjects
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category.id)}
                className="rounded-full"
              >
                {category.label}
              </Button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {galleryImages.map((image, index) => (
              <GalleryImage
                key={index}
                src={image.src}
                alt={image.alt}
                className={image.className}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Hello! I'm a passionate photographer dedicated to capturing the beauty in everyday moments. With over 10 years of experience, I specialize in nature, portrait, and event photography.
                </p>
                <p>
                  My approach combines technical expertise with an artistic eye, allowing me to create images that not only document a moment but tell a story that resonates with viewers.
                </p>
                <p>
                  Whether I'm shooting vast landscapes or intimate portraits, I strive to create images that evoke emotion and preserve memories that last a lifetime.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Button variant="outline" className="rounded-full" asChild>
                  <a href="#contact">
                    <Mail className="mr-2 h-4 w-4" />
                    Contact Me
                  </a>
                </Button>
              </div>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-lg">
              <img 
                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5" 
                alt="Photographer portrait" 
                className="object-cover w-full h-full" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-muted-foreground max-w-2xl">
              Interested in working with me? Let's discuss your photography needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <span>email@example.com</span>
              </div>
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-primary" />
                <span>Available for bookings worldwide</span>
              </div>
              <div className="pt-4">
                <h3 className="font-medium mb-2">Follow me</h3>
                <div className="flex gap-4">
                  <a href="#" className="text-muted-foreground hover:text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Name</label>
                  <input id="name" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Your name" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email</label>
                  <input id="email" type="email" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Your email" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">Message</label>
                  <textarea id="message" className="flex min-h-32 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Your message"></textarea>
                </div>
                <Button className="w-full">Send Message</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 border-t">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-muted-foreground">© 2025 PhotoPortfolio. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="text-sm text-muted-foreground hover:underline">Privacy Policy</a>
              <a href="#" className="text-sm text-muted-foreground hover:underline">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}