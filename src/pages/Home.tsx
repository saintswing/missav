import { useState } from "react";
import Navbar from "@/components/Navbar";
import VideoCard from "@/components/VideoCard";
import { mockVideos, categories, getVideosByCategory } from "@/data/mockData";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("所有");

  const featuredVideos = mockVideos.slice(0, 4);
  const popularVideos = [...mockVideos].sort((a, b) => b.views - a.views).slice(0, 8);
  const latestVideos = [...mockVideos].reverse().slice(0, 8);
  const uncensoredVideos = mockVideos.filter(v => v.tags.includes("无码")).slice(0, 4);
  const chineseSubtitleVideos = mockVideos.filter(v => v.tags.includes("中文字幕")).slice(0, 4);

  const displayVideos = activeCategory === "所有" 
    ? mockVideos 
    : getVideosByCategory(activeCategory);

  return (
    <div className="min-h-screen bg-primary">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">推荐观看</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featuredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>

        <div className="mb-8">
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-accent text-white"
                    : "bg-secondary text-gray-300 hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">
              {activeCategory === "所有" ? "热门视频" : `${activeCategory}视频`}
            </h2>
            <span className="text-gray-400 text-sm">
              {displayVideos.length} 个视频
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {displayVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>

        {activeCategory === "所有" && (
          <>
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-6">最新发布</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {latestVideos.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-6">中文字幕</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {chineseSubtitleVideos.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-6">无码专区</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {uncensoredVideos.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-6">随机推荐</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {popularVideos.slice(4, 8).map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="bg-secondary mt-16 py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="text-2xl font-bold text-white mb-4">
            <span className="text-accent">Miss</span>AV
          </div>
          <p className="text-gray-400 text-sm mb-4">
            高清成人视频在线观看
          </p>
          <div className="flex justify-center gap-6 text-sm text-gray-400">
            <span>关于我们</span>
            <span>联系方式</span>
            <span>隐私政策</span>
            <span>用户协议</span>
          </div>
          <p className="text-gray-500 text-xs mt-6">
            © 2024 MissAV. All rights reserved.
          </p>
        </div>
      </footer>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
