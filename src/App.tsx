import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import VideoDetail from "@/pages/VideoDetail";
import Search from "@/pages/Search";
import Category from "@/pages/Category";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/video/:id" element={<VideoDetail />} />
        <Route path="/search" element={<Search />} />
        <Route path="/category/:category" element={<Category />} />
      </Routes>
    </Router>
  );
}
