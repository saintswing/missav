import { useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import VideoCard from "@/components/VideoCard";
import { searchVideos } from "@/data/mockData";
import { Search as SearchIcon } from "lucide-react";

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const videos = searchVideos(query);

  return (
    <div className="min-h-screen bg-primary">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <SearchIcon className="w-6 h-6 text-accent" />
            <h1 className="text-2xl font-bold text-white">
              搜索结果
            </h1>
          </div>
          <p className="text-gray-400">
            关键词: "<span className="text-white font-semibold">{query}</span>" 
            - 找到 <span className="text-accent font-bold">{videos.length}</span> 个视频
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
              <SearchIcon className="w-10 h-10 text-gray-500" />
            </div>
            <p className="text-gray-400 text-lg mb-2">未找到相关视频</p>
            <p className="text-gray-500 mt-2">请尝试搜索其他关键词，如演员名称或标签</p>
          </div>
        )}
      </main>
    </div>
  );
}
