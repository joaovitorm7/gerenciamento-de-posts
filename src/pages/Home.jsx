import { useEffect, useState } from "react";
import { getPosts } from "../services/api";
import { usePosts } from "../contexts/PostsContext";
import { useTheme } from "../contexts/ThemeContext"; 
import PostCard from "../components/PostCrad";
import { BookOpen, Sparkles, Loader2 } from "lucide-react";
import "../styles/Home.css";

function Home() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { localPosts } = usePosts();
    const { isDark } = useTheme();

    useEffect(() => {
        const loadPosts = async () => {
            try {
                const data = await getPosts();
                setPosts(data);
            } catch (error) {
                console.error("Erro ao carregar posts:", error);
                setPosts([]);
            } finally {
                setLoading(false);
            }
        };

        loadPosts();
    }, []);

    const allPosts = [...localPosts, ...posts.slice(0, 10)];

    return (
        <div className="home">
            <div className="home-header">
                <div className="home-hero">
                    <div className="home-icon">
                        {isDark ? <Sparkles size={48} /> : <BookOpen size={48} />}
                    </div>
                    <h1 className="home-title">
                        {isDark ? '🌙 Explore no Escuro' : '☀️ Meus Posts Incríveis'}
                    </h1>
                    <p className="home-subtitle">
                        Descubra conteúdos fascinantes e compartilhe suas ideias
                    </p>
                </div>
            </div>

            {loading ? (
                <div className="loading">
                    <Loader2 size={24} className="loading-spinner" />
                    <span>Carregando posts...</span>
                </div>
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