import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PostsProvider } from "./contexts/PostsContext";
import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";
import Navbar from "./components/Navbar";
import PostDetail from "./pages/PostDetail";


function App() {
  return (
    <PostsProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/post/:id" element={<PostDetail />} />
        </Routes>
      </BrowserRouter>
    </PostsProvider>
  );
}

export default App;