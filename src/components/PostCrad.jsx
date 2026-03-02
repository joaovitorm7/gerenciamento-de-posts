import { Link } from "react-router-dom";
import { User, Calendar, ArrowRight, Trash2 } from "lucide-react";
import { usePosts } from "../contexts/PostsContext";
import "../styles/PostCard.css";

function PostCard({ post }) {

    const { deleteLocalPost } = usePosts();

    const handleDelete = (postId) => {
        deleteLocalPost(postId);
    };

    // Formatar data usando createdAt
    const formatDate = (ts) => {
        if (!ts) return '—';
        const date = typeof ts === 'number' ? new Date(ts) : new Date(ts);
        if (isNaN(date.getTime())) return '—';
        return date.toLocaleString('pt-BR', { 
            dateStyle: 'short',
            timeStyle: 'short'
        });
    };

    return (
        <article className="card post-card">
            <div className="post-card-header">
                <div className="post-card-meta">
                    <div className="post-card-author">
                        <User size={14} />
                        <span>Usuário {post.userId}</span>
                    </div>
                    <div className="post-card-date">
                        <Calendar size={14} />
                        <span>{formatDate(post.createdAt)}</span>
                    </div>
                </div>
            </div>
            
            <div className="post-card-content">
                <h3 className="post-card-title">{post.title}</h3>
                <p className="post-card-excerpt">{post.body}</p>
            </div>
            
            <Link to={`/post/${post.id}`} className="post-card-link">
                <span>Ler mais</span>
                <ArrowRight size={16} />
            </Link>

            <div className="post-card-actions">
                <Link to={`/post/${post.id}`} className="post-card-link">
                    <span>Ler mais</span>
                    <ArrowRight size={16} />
                </Link>

                <button
                    onClick={() => {
                        if (confirm('Tem certeza que deseja deletar este post?')) {
                            handleDelete(post.id);
                        }
                    }}
                    className="post-card-delete"
                    title="Deletar post"
                >
                    <Trash2 size={16} />
                </button>
            </div>

        </article>
    );
}

export default PostCard;