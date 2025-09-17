export type VideoSlide = {
  id: number;
  videoUrl: string;
  title: string;
  description: string;
};

export const videoSlides: VideoSlide[] = [
  {
    id: 1,
    videoUrl: '/videos/3.0-15.0.mp4', // Example of a local video
    title: 'Your Awesome Video',
    description: 'This is where the description of your awesome video goes.',
  },
  {
    id: 2,
    videoUrl: '/videos/80.0-104.0.mp4',
    title: 'Urban Velocity',
    description: 'Experience the pulse of the city that never sleeps.',
  },
  {
    id: 3,
    videoUrl: '/videos/87.0-120.0.mp4',
    title: 'Cosmic Journey',
    description: 'Travel through vibrant nebulae and distant galaxies.',
  },
];
