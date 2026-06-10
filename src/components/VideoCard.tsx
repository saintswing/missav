import { Video } from "@/data/mockData";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

interface VideoCardProps {
  video: Video;
}

export default function VideoCard({ video }: VideoCardProps) {
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);

  const handleImgError = () => {
    setImgError(true);
  };

  return (
    <div 
      className="group cursor-pointer transition-transform duration-300 hover:scale-105"
      onClick={() => navigate(`/video/${video.id}`)}
    >
      <div className="relative aspect-video bg-secondary rounded-lg overflow-hidden">
        {imgError ? (
          <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex flex-col items-center justify-center">
            <svg className="w-12 h-12 text-gray-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <span className="text-gray-500 text-xs">{video.actress}</span>
          </div>
        ) : (
          <img 
            src={video.thumbnail} 
            alt={video.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={handleImgError}
          />
        )}
        <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-xs text-white">
          {video.duration}
        </div>
        <div className="absolute top-2 left-2 bg-accent/90 px-2 py-1 rounded text-xs text-white">
          {video.id}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
            </svg>
          </div>
        </div>
      </div>
      <div className="mt-3">
        <h3 className="text-white font-medium line-clamp-2 text-sm group-hover:text-accent transition-colors">
          {video.title}
        </h3>
        <p className="text-accent text-xs mt-1 group-hover:text-accentHover transition-colors">
          {video.actress}
        </p>
        <div className="flex items-center gap-3 mt-2 text-gray-400 text-xs">
          <span>{video.views.toLocaleString()} 次观看</span>
          <span>•</span>
          <span>{video.createdAt}</span>
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {video.tags.slice(0, 2).map((tag, index) => (
            <span key={index} className="text-xs bg-secondary/50 text-gray-300 px-2 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
