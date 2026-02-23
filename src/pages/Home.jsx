import { useEffect, useState } from "react";
import { getPosts } from "../services/api";
import { usePosts } from "../contexts/PostsContext";
import PostCard from "../components/PostCrad";
import "../styles/Home.css";
import { useLocation } from "react-router-dom";

function Home() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const location = useLocation();
    const { localPosts } = usePosts();

    useEffect(() => {
        getPosts().then(data => {
            setPosts(data);
            setLoading(false);
        });
    }, []);

    const allPosts = [...localPosts, ...posts.slice(0, 10)];

    return (
        <div className="home">
            <div className="home-header">
                <h1 className="home-title">📚 Meus Posts</h1>
                <p className="home-subtitle">Explore e descubra novos conteúdos</p>
            </div>

            {loading ? (
                <div className="loading">⏳ Carregando posts...</div>
            ) : (
                <div className="posts-grid">
                        {allPosts.map(post => (
                            <PostCard key={post.id} post={post} />
                        ))}
                </div>
            )}
        </div>
    );
}

export default Home;