export type VideoSlide = {
  id: number;
  videoUrl: string;
  title: string;
  description: string;
};

export const videoSlides: VideoSlide[] = [
  {
    id: 1,
    videoUrl: 'https://cdn.pixabay.com/video/2023/02/25/152085-802335503_tiny.mp4',
    title: 'Urban Velocity',
    description: 'Experience the pulse of the city that never sleeps.',
  },
  {
    id: 2,
    videoUrl: 'https://youtu.be/q8H1ikm5DvY?list=RDMM',
    title: 'Nature\'s Cascade',
    description: 'Discover tranquility in the heart of the forest.',
  },
  {
    id: 3,
    videoUrl: 'https://videos.pexels.com/video-files/3129949/3129949-hd_1280_720_25fps.mp4',
    title: 'Cosmic Journey',
    description: 'Travel through vibrant nebulae and distant galaxies.',
  },
];
