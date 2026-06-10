import { useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import VideoCard from "@/components/VideoCard";
import { getVideosByCategory } from "@/data/mockData";
import { Grid3x3 } from "lucide-react";

export default function Category() {
  const { category } = useParams<{ category: string }>();
  const decodedCategory = category ? decodeURIComponent(category) : "";
  const videos = getVideosByCategory(decodedCategory);

  return (
    <div className="min-h-screen bg-primary">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Grid3x3 className="w-6 h-6 text-accent" />
            <h1 className="text-2xl font-bold text-white">
              {decodedCategory}
            </h1>
          </div>
          <p className="text-gray-400">
            共找到 <span className="text-accent font-bold">{videos.length}</span> 个视频
          </p>
        </div>

        {videos.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-6 bg-secondary rounded-full flex items-center justify-center">
              <Grid3x3 className="w-10 h-10 text-gray-500" />
            </div>
            <p className="text-gray-400 text-lg mb-2">该分类暂无视频</p>
            <p className="text-gray-500 mt-2">敬请期待更多精彩内容</p>
          </div>
        )}
      </main>
    </div>
  );
}
