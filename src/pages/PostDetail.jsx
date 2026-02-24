import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPost } from "../services/api";
import { usePosts } from "../contexts/PostsContext";
import { 
    ArrowLeft, 
    User, 
    Calendar, 
    Hash,
    Loader2 
} from "lucide-react";
import "../styles/PostDetail.css";

function PostDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const { localPosts } = usePosts();

    useEffect(() => {
        const loadPost = async () => {
            const postId = parseInt(id);
            
            // PRIMEIRO: Procura nos posts locais
            const localPost = localPosts.find(p => p.id === postId);
            if (localPost) {
                setPost(localPost);
                setLoading(false);
                return;
            }
            
            // SENÃO: Busca na API
            try {
                const data = await getPost(id);
                setPost(data);
            } catch (error) {
                console.error("Erro ao carregar post:", error);
                setPost(null);
            } finally {
                setLoading(false);
            }
        };

        loadPost();
    }, [id, localPosts]);

    if (loading) {
        return (
            <div className="loading">
                <Loader2 size={24} className="loading-spinner" />
                <span>Carregando post...</span>
            </div>
        );
    }

    if (!post) {
        return (
            <div className="error">
                <Hash size={48} />
                <h2>Post não encontrado</h2>
                <p>O post que você está procurando não existe.</p>
            </div>
        );
    }

    return (
        <div className="post-detail">
            <div className="post-detail-container">
                <button onClick={() => navigate(-1)} className="post-detail-back">
                    <ArrowLeft size={16} />
                    <span>Voltar</span>
                </button>

                <article className="post-detail-article">
                    <header className="post-detail-header">
                        <h1 className="post-detail-title">{post.title}</h1>
                        <div className="post-detail-meta">
                            <div className="meta-item">
                                <User size={16} />
                                <span>Usuário {post.userId}</span>
                            </div>
                            <div className="meta-item">
                                <Hash size={16} />
                                <span>Post #{post.id}</span>
                            </div>
                        </div>
                    </header>
                    
                    <div className="post-detail-content">
                        <p>{post.body}</p>
                    </div>
                </article>
            </div>
        </div>
    );
}

export default PostDetail;