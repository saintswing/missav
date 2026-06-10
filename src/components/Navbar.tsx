import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search, Menu, X } from "lucide-react";
import { categories } from "@/data/mockData";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setMobileMenuOpen(false);
    }
  };

  const handleCategoryClick = (category: string) => {
    if (category === "所有") {
      navigate("/");
    } else {
      navigate(`/category/${encodeURIComponent(category)}`);
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-primary/95 backdrop-blur-sm sticky top-0 z-50 border-b border-secondary">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div 
            className="flex items-center cursor-pointer"
            onClick={() => navigate("/")}
          >
            <div className="text-2xl font-bold text-white">
              <span className="text-accent">Miss</span>AV
            </div>
          </div>

          <div className="hidden md:flex items-center flex-1 max-w-2xl mx-8">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索视频..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-secondary border border-secondary rounded-full py-2 px-4 pr-12 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-accent hover:bg-accentHover text-white rounded-full p-1.5 transition-colors"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {categories.slice(1, 5).map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className="text-gray-300 hover:text-accent transition-colors text-sm font-medium"
              >
                {category}
              </button>
            ))}
          </div>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-secondary">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索视频..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-secondary border border-secondary rounded-full py-2 px-4 pr-12 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-accent hover:bg-accentHover text-white rounded-full p-1.5 transition-colors"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </form>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryClick(category)}
                  className="px-4 py-2 bg-secondary hover:bg-accent text-gray-300 hover:text-white rounded-full text-sm transition-colors"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
