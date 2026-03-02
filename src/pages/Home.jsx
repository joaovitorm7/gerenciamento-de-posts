import { useEffect, useState, useMemo } from "react";
import { getPosts } from "../services/api";
import { usePosts } from "../contexts/PostsContext";
import { useTheme } from "../contexts/ThemeContext"; 
import PostCard from "../components/PostCrad";
import { BookOpen, Sparkles, Loader2, ArrowUp, ArrowDown } from "lucide-react";
import "../styles/Home.css";

function Home() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sortOrder, setSortOrder] = useState('newest');
    const { localPosts } = usePosts();
    const { isDark } = useTheme();

    useEffect(() => {
        const loadPosts = async () => {
            try {
                const data = await getPosts();

                const postWithDates = data.map((p, index) => ({
                    ...p,
                    createdAt: Date.now() - (index * 1000 * 60 * 60)
                }));

                setPosts(postWithDates);
            } catch (error) {
                console.error("Erro ao carregar posts:", error);
                setPosts([]);
            } finally {
                setLoading(false);
            }
        };

        loadPosts();
    }, []);

    // Função para converter timestamps para number
    const getTimestamp = (p) => {
        if (!p || !p.createdAt) return 0;
        if (typeof p.createdAt === 'number') return p.createdAt;
        const t = Date.parse(p.createdAt);
        return Number.isNaN(t) ? 0 : t;
    };

    // Combina e ordena posts
    const sortedPosts = useMemo(() => {
        const allPosts = [...localPosts, ...posts.slice(0, 10)];
        
        return allPosts.slice().sort((a, b) => {
            const timeA = getTimestamp(a);
            const timeB = getTimestamp(b);
            
            if (sortOrder === 'newest') {
                return timeB - timeA; // Mais recentes primeiro
            } else {
                return timeA - timeB; // Mais antigos primeiro
            }
        });
    }, [localPosts, posts, sortOrder]);

    return (
        <div className="home">
            <div className="home-header">
                <div className="home-hero">
                    <div className="home-icon">
                        {isDark ? <Sparkles size={48} /> : <BookOpen size={48} />}
                    </div>
                    <h1 className="home-title">
                        {isDark ? '🌙 Meus Posts Incríveis' : '☀️ Meus Posts Incríveis'}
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
                    <>
                        {/* Controles de Ordenação */}
                        <div className="home-controls">
                            <label htmlFor="sort" className="sort-label">
                                Ordenar por:
                            </label>
                            <select
                                id="sort"
                                value={sortOrder}
                                onChange={(e) => setSortOrder(e.target.value)}
                                className="sort-select"
                            >
                                <option value="newest">
                                    ↓ Mais Recentes
                                </option>
                                <option value="oldest">
                                    ↑ Mais Antigos
                                </option>
                            </select>

                            {/* Alternativa: Botões Toggle */}
                            <div className="sort-buttons">
                                <button
                                    onClick={() => setSortOrder('newest')}
                                    className={`sort-btn ${sortOrder === 'newest' ? 'active' : ''}`}
                                >
                                    <ArrowDown size={16} />
                                    Recentes
                                </button>
                                <button
                                    onClick={() => setSortOrder('oldest')}
                                    className={`sort-btn ${sortOrder === 'oldest' ? 'active' : ''}`}
                                >
                                    <ArrowUp size={16} />
                                    Antigos
                                </button>
                            </div>
                        </div>

                        <div className="posts-grid">
                            {sortedPosts.map(post => (
                                <PostCard key={post.id} post={post} />
                            ))}
                        </div>
                    </>
            )}
        </div>
    );
}

export default Home;