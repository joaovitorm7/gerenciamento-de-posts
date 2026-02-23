import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPost } from "../services/api";
import { usePosts } from "../contexts/PostsContext";
import "../styles/PostDetail.css";

function PostDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const { localPosts } = usePosts();

    useEffect(() => {
        const postId = parseInt(id);
        
        // PRIMEIRO: Procura nos posts locais
        const localPost = localPosts.find(p => p.id === postId);
        if (localPost) {
            setPost(localPost);
            setLoading(false);
            return;
        }
        
        // SENÃO: Busca na API
        getPost(id).then(data => {
            setPost(data);
            setLoading(false);
        });
    }, [id, localPosts]);

    if (loading) {
        return <div className="loading">Carregando post...</div>;
    }

    if (!post) {
        return <div className="error">Post não encontrado!</div>;
    }

    return (
        <div className="post-detail">
            <div className="post-detail-container">
                <button onClick={() => navigate(-1)} className="post-detail-back">
                    ← Voltar
                </button>

                <article className="post-detail-article">
                    <h1 className="post-detail-title">{post.title}</h1>
                    <div className="post-detail-meta">
                        <span className="post-detail-user">Usuário: {post.userId}</span>
                        <span className="post-detail-id">Post #{post.id}</span>
                    </div>
                    <div className="post-detail-content">
                        <p>{post.body}</p>
                    </div>
                </article>
            </div>
        </div>
    );
}

export default PostDetail;