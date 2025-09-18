"use client";

import { useState, useEffect, useRef } from 'react';
import { videoSlides } from '@/lib/videos';
import { Button } from '@/components/ui/button';
import { Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function VideoSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const prevSlideRef = useRef(0);

  const goToSlide = (slideIndex: number) => {
    if(slideIndex === currentSlide) return;
    prevSlideRef.current = currentSlide;
    setCurrentSlide(slideIndex);
  };

  const handleNext = () => {
    goToSlide((currentSlide + 1) % videoSlides.length);
  };

  const handlePrev = () => {
    goToSlide((currentSlide - 1 + videoSlides.length) % videoSlides.length);
  };

  const togglePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  useEffect(() => {
    const prevVideo = videoRefs.current[prevSlideRef.current];
    if (prevVideo && prevSlideRef.current !== currentSlide) {
      prevVideo.pause();
      prevVideo.currentTime = 0;
    }
    
    const currentVideo = videoRefs.current[currentSlide];
    if (currentVideo) {
      if (isPlaying) {
        const playPromise = currentVideo.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.error("Video play failed:", error);
            setIsPlaying(false);
          });
        }
      } else {
        currentVideo.pause();
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSlide, isPlaying]);
  
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-background">
      {videoSlides.map((slide, index) => (
        <video
          key={slide.id}
          ref={(el) => (videoRefs.current[index] = el)}
          src={slide.videoUrl}
          className={cn(
            "absolute top-0 left-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out",
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          )}
          playsInline
          muted
          onEnded={handleNext}
        />
      ))}
      <div className="absolute inset-0 z-20 bg-black/40" />

      <div className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center text-white p-4">
        <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-5 duration-1000" key={currentSlide}>
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-headline font-black uppercase tracking-tight text-shadow-lg">{videoSlides[currentSlide].title}</h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-shadow">{videoSlides[currentSlide].description}</p>
        </div>
      </div>
      
      <div className="absolute bottom-5 left-1/2 z-40 -translate-x-1/2 flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={handlePrev} className="text-accent hover:bg-accent/20 hover:text-accent rounded-full backdrop-blur-sm bg-black/20">
          <ChevronLeft className="h-8 w-8" />
          <span className="sr-only">Previous slide</span>
        </Button>
        {/* <Button variant="ghost" size="icon" onClick={togglePlayPause} className="text-accent hover:bg-accent/20 hover:text-accent rounded-full backdrop-blur-sm bg-black/20 h-16 w-16 border-2 border-accent/50">
          {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
          <span className="sr-only">{isPlaying ? "Pause" : "Play"}</span>
        </Button> */}
        <Button variant="ghost" size="icon" onClick={handleNext} className="text-accent hover:bg-accent/20 hover:text-accent rounded-full backdrop-blur-sm bg-black/20">
          <ChevronRight className="h-8 w-8" />
          <span className="sr-only">Next slide</span>
        </Button>
      </div>
      <div className="absolute bottom-28 md:bottom-24 left-1/2 z-40 -translate-x-1/2 flex items-center gap-2">
        {videoSlides.map((_, index) => (
            <button
                key={index}
                onClick={() => goToSlide(index)}
                className={cn(
                    "h-2 w-8 rounded-full transition-all duration-300",
                    index === currentSlide ? "bg-accent" : "bg-white/50 hover:bg-white/80"
                )}
                aria-label={`Go to slide ${index + 1}`}
            />
        ))}
      </div>
    </div>
  );
}
