export type VideoSlide = {
  id: number;
  videoUrl: string;
  title: string;
  description: string;
};

export const videoSlides: VideoSlide[] = [
  {
    id: 1,
    videoUrl: 'https://videos.pexels.com/video-files/5546132/5546132-hd_1280_720_30fps.mp4',
    title: 'Urban Velocity',
    description: 'Experience the pulse of the city that never sleeps.',
  },
  {
    id: 2,
    videoUrl: 'https://videos.pexels.com/video-files/3448253/3448253-hd_1280_720_25fps.mp4',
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
