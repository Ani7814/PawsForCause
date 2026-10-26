import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { PawTracing, FloatingPaws } from "@/components/PawAnimation";
import { Navigation } from "@/components/Navigation";
import { AddEventDialog } from "@/components/AddEventDialog";
import { PasswordDialog } from "@/components/PasswordDialog";
import { ContactDialog } from "@/components/ContactDialog";
import { useEvents, useDeleteEvent } from "@/hooks/use-events";
import { useAdmin } from "@/lib/admin";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Calendar, 
  MapPin, 
  Trash2, 
  Heart, 
  ArrowRight,
  Bone,
  Salad,
  Activity,
  PawPrint,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const HERO_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    alt: "Happy golden retriever being petted",
  },
  {
    src: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    alt: "Cute puppy looking up",
  },
  {
    src: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    alt: "Smiling dog outdoors",
  },
  {
    src: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    alt: "Playful dog in a field",
  },
];

export default function Home() {
  const { data: events, isLoading, error } = useEvents();
  const deleteEvent = useDeleteEvent();
  const { isAdmin } = useAdmin();
  const [contactOpen, setContactOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const goToImage = (index: number) => setHeroIndex(index);
  const nextImage = () =>
    setHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
  const prevImage = () =>
    setHeroIndex((prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);

  const handleDeleteClick = (id: number) => {
    if (isAdmin) {
      deleteEvent.mutate(id);
    } else {
      setPendingDeleteId(id);
      setPasswordOpen(true);
    }
  };

  const handlePasswordSuccess = () => {
    if (pendingDeleteId) {
      deleteEvent.mutate(pendingDeleteId);
      setPendingDeleteId(null);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1 
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-background selection:bg-primary/30">
      <Navigation />
      
      {/* --- HERO SECTION --- */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-b from-primary/20 via-white to-white">
        <FloatingPaws />
        
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full shadow-sm mb-6 border border-primary/20">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-medium text-primary-foreground/70">Advocating for Pet Wellness</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold font-display text-primary-foreground mb-6 leading-[1.1]">
              Happy Pets, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary p-1">
                Healthy Lives.
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Join a community dedicated to improving pet nutrition, wellness, and overall happiness through education and advocacy.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="rounded-full px-8 h-14 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl shadow-primary/25 hover:-translate-y-1 transition-all duration-300"
                onClick={() => document.getElementById('mission')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Our Mission
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full px-8 h-14 text-lg font-semibold border-2 hover:bg-secondary/20 hover:text-secondary-foreground"
                onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}
              >
                See Events
              </Button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[400px] md:h-[600px] flex items-center justify-center"
          >
            {/* Unsplash image with credit: Golden Retriever by Chewy */}
            <div className="absolute inset-0 bg-secondary/30 rounded-[3rem] rotate-3 transform transition-transform hover:rotate-6 duration-500" />
            <div className="absolute inset-0 bg-primary/30 rounded-[3rem] -rotate-3 transform transition-transform hover:-rotate-6 duration-500" />
            
            <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl">
              {/* Background animation behind images */}
              <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                 <PawTracing />
              </div>

              {/* Carousel of dog images */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={HERO_IMAGES[heroIndex].src}
                  src={HERO_IMAGES[heroIndex].src}
                  alt={HERO_IMAGES[heroIndex].alt}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 0.9, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-multiply"
                  data-testid={`img-hero-${heroIndex}`}
                />
              </AnimatePresence>

              {/* Carousel arrows */}
              <button
                type="button"
                onClick={prevImage}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center shadow-lg transition-all hover:scale-110"
                data-testid="button-hero-prev"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextImage}
                aria-label="Next image"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center shadow-lg transition-all hover:scale-110"
                data-testid="button-hero-next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Carousel dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
                {HERO_IMAGES.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => goToImage(idx)}
                    aria-label={`Go to image ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === heroIndex
                        ? "bg-white w-6"
                        : "bg-white/50 hover:bg-white/80 w-2"
                    }`}
                    data-testid={`button-hero-dot-${idx}`}
                  />
                ))}
              </div>

              {/* Floating cards */}
              <motion.div 
                className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg max-w-[200px]"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Salad className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="font-bold text-sm">Nutrition First</span>
                </div>
                <p className="text-xs text-muted-foreground">Proper diet extends life expectancy by up to 20%.</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* --- MISSION SECTION --- */}
      <section id="mission" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-secondary-foreground font-semibold uppercase tracking-wider text-sm">Why We Exist</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-2 mb-6">Advocating for those who can't speak</h2>
            <p className="text-muted-foreground text-lg">
              We believe every pet deserves a healthy life. Our student-led club focuses on three key pillars of pet wellness.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Salad className="w-8 h-8 text-green-500" />, 
                title: "Nutrition Education", 
                desc: "Workshops on reading labels, raw feeding, and balanced diets." 
              },
              { 
                icon: <Activity className="w-8 h-8 text-blue-500" />, 
                title: "Active Lifestyle", 
                desc: "Group walks, agility training tips, and obesity prevention." 
              },
              { 
                icon: <Heart className="w-8 h-8 text-rose-500" />, 
                title: "Mental Wellness", 
                desc: "Enrichment activities to keep tails wagging and minds sharp." 
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-muted/30 p-8 rounded-3xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
              >
                <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-primary-foreground">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- EVENTS SECTION --- */}
      <section id="events" className="py-24 bg-secondary/20 relative">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
        
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-primary font-semibold uppercase tracking-wider text-sm">Get Involved</span>
              <h2 className="text-4xl font-display font-bold mt-2">Upcoming Events</h2>
            </div>
            <AddEventDialog />
          </div>

          {isLoading ? (
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[1, 2, 3].map((i) => (
                 <div key={i} className="h-64 bg-white/50 rounded-3xl animate-pulse" />
               ))}
             </div>
          ) : error ? (
            <div className="text-center py-12 bg-white rounded-3xl border border-destructive/20">
              <p className="text-destructive font-medium">Unable to load events at this time.</p>
            </div>
          ) : events?.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-border">
              <div className="bg-secondary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground">No events scheduled</h3>
              <p className="text-muted-foreground mt-2">Check back soon for upcoming activities!</p>
            </div>
          ) : (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {events?.map((event) => (
                <motion.div key={event.id} variants={itemVariants}>
                  <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-3xl overflow-hidden bg-white flex flex-col group">
                    <div className="h-2 bg-gradient-to-r from-primary to-secondary" />
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-4">
                        <div className="bg-primary/10 text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                          {format(new Date(event.date), "MMM d")}
                        </div>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 -mt-2 -mr-2"
                              onClick={() => handleDeleteClick(event.id)}
                              data-testid={`button-delete-event-${event.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Delete Event</TooltipContent>
                        </Tooltip>
                      </div>
                      
                      <h3 className="text-xl font-bold mb-2 text-primary-foreground group-hover:text-gray-600 transition-colors">
                        {event.title}
                      </h3>
                      
                      <p className="text-muted-foreground text-sm mb-6 line-clamp-3 flex-1">
                        {event.description}
                      </p>
                      
                      <div className="space-y-2 mt-auto text-sm text-foreground/80">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-secondary" />
                          <span>{format(new Date(event.date), "EEEE, h:mm a")}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-secondary" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* --- GET INVOLVED --- */}
      <section id="join" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <div className="inline-block bg-white/20 p-4 rounded-full mb-8">
              <Bone className="w-8 h-8 text-primary-foreground" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to make a difference?</h2>
            <p className="text-xl opacity-90 mb-10 leading-relaxed">
              Whether you have a pet or just love them, there's a place for you in our club. Join us for our next meeting!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary-foreground hover:bg-white/90 rounded-full h-14 px-8 text-lg font-bold shadow-lg">
                Sign Up Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/30 text-primary-foreground hover:bg-white/10 rounded-full h-14 px-8 text-lg font-semibold backdrop-blur-sm"
                onClick={() => setContactOpen(true)}
                data-testid="button-contact-us"
              >
                Contact Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="bg-primary-foreground text-white/80 py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-8 opacity-80">
            <PawPrint className="w-6 h-6" />
            <span className="text-xl font-display font-bold">Paws for a Cause</span>
          </div>
          <div className="flex justify-center gap-8 mb-8 text-sm font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="hover:text-white transition-colors"
              data-testid="link-footer-contact"
            >
              Contact
            </button>
          </div>
          <p className="text-xs opacity-50">
            &copy; {new Date().getFullYear()} Paws for a Cause. All rights reserved.
          </p>
        </div>
      </footer>

      <ContactDialog open={contactOpen} onOpenChange={setContactOpen} />
      <PasswordDialog
        open={passwordOpen}
        onOpenChange={(open) => {
          setPasswordOpen(open);
          if (!open) setPendingDeleteId(null);
        }}
        onSuccess={handlePasswordSuccess}
      />
    </div>
  );
}
