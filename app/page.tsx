import { videos, videoStats } from '@/lib/data';
import StatsBanner from '@/components/stats-banner';
import FeaturedVideo from '@/components/featured-video';
import VideoGrid from '@/components/video-grid';
import FAQSection from '@/components/faq-section';

export default function Home() {
  // Use the first video as the featured video
  const featuredVideo = videos[0];
  
  // Rest of the videos for the grid
  const gridVideos = videos.slice(1);
  
  return (
    <div className="pt-24 pb-12">
      <div className="container mb-8">
        <StatsBanner 
          totalVideos={videoStats.totalVideos}
          newTodayVideos={videoStats.newTodayVideos}
          lastUpdated={videoStats.lastUpdated}
        />
      </div>
      
      <div className="container mb-12">
        <FeaturedVideo video={featuredVideo} />
      </div>
      
      <div className="container">
        <VideoGrid 
          videos={gridVideos} 
          title="探索更多视频" 
        />
      </div>
      
      <FAQSection />
    </div>
  );
}