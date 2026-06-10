import { useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { getVideoById, mockVideos } from "@/data/mockData";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Play, ThumbsUp, Share2, Bookmark, Eye, Calendar } from "lucide-react";
import { useState } from "react";
import VideoCard from "@/components/VideoCard";

export default function VideoDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const video = id ? getVideoById(id) : undefined;
  const [imgError, setImgError] = useState(false);

  const handleImgError = () => {
    setImgError(true);
  };

  if (!video) {
    return (
      <div className="min-h-screen bg-primary">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">视频未找到</h2>
          <button
            onClick={() => navigate("/")}
            className="text-accent hover:underline"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  const relatedVideos = mockVideos.filter(v => v.id !== video.id).slice(0, 8);

  return (
    <div className="min-h-screen bg-primary">
      <Navbar />
      
      <main className="container mx-auto px-4 py-6">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>返回</span>
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="relative aspect-video bg-black rounded-xl overflow-hidden mb-6">
              {imgError ? (
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex flex-col items-center justify-center">
                  <div className="w-20 h-20 bg-accent/90 rounded-full flex items-center justify-center mb-4">
                    <Play className="w-10 h-10 text-white ml-1" />
                  </div>
                  <span className="text-gray-300">{video.actress}</span>
                </div>
              ) : (
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover"
                  onError={handleImgError}
                />
              )}
              {!imgError && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-center justify-center">
                  <div className="w-20 h-20 bg-accent/90 hover:bg-accent rounded-full flex items-center justify-center cursor-pointer transition-all hover:scale-110">
                    <Play className="w-10 h-10 text-white ml-1" />
                  </div>
                </div>
              )}
              <div className="absolute bottom-4 left-4 bg-black/80 px-3 py-1.5 rounded text-sm text-white">
                {video.id}
              </div>
            </div>

            <h1 className="text-xl md:text-2xl font-bold text-white mb-4">
              {video.title}
            </h1>

            <div className="flex items-center gap-2 mb-4">
              <span className="text-accent font-semibold text-lg">
                {video.actress}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {video.tags.map((tag, index) => (
                <span 
                  key={index} 
                  className="px-3 py-1 bg-secondary hover:bg-secondary/80 text-white rounded-full text-sm transition-colors cursor-pointer"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-4 text-gray-400">
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  <span>{video.views.toLocaleString()} 次观看</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{video.createdAt}</span>
                </div>
                <div>
                  <span className="text-gray-300">{video.duration}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/80 text-white rounded-full transition-colors">
                  <ThumbsUp className="w-4 h-4" />
                  <span className="text-sm">点赞</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/80 text-white rounded-full transition-colors">
                  <Share2 className="w-4 h-4" />
                  <span className="text-sm">分享</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/80 text-white rounded-full transition-colors">
                  <Bookmark className="w-4 h-4" />
                  <span className="text-sm">收藏</span>
                </button>
              </div>
            </div>

            <div className="bg-secondary/30 rounded-xl p-6 mb-8">
              <h3 className="text-white font-semibold mb-3">影片简介</h3>
              <p className="text-gray-400 leading-relaxed">
                这是一部由 {video.actress} 主演的精彩影片。影片包含丰富的内容和精彩的表演，适合欣赏。
                影片于 {video.createdAt} 发布，已获得 {video.views.toLocaleString()} 次观看。
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-bold text-white mb-4">相关推荐</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {relatedVideos.map((v) => (
                  <VideoCard key={v.id} video={v} />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-secondary/30 rounded-xl p-4 mb-6">
              <h3 className="text-white font-semibold mb-4">订阅演员</h3>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-accentHover rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {video.actress.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium">{video.actress}</p>
                  <p className="text-gray-400 text-sm">演员</p>
                </div>
                <button className="px-4 py-2 bg-accent hover:bg-accentHover text-white rounded-full text-sm font-medium transition-colors">
                  订阅
                </button>
              </div>
            </div>

            <div className="bg-secondary/30 rounded-xl p-4">
              <h3 className="text-white font-semibold mb-4">热门标签</h3>
              <div className="flex flex-wrap gap-2">
                {["中文字幕", "高清", "无码", "剧情", "人妻", "学生", "制服", "巨乳", "熟女", "清纯"].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-secondary hover:bg-secondary/80 text-white rounded-full text-sm cursor-pointer transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
