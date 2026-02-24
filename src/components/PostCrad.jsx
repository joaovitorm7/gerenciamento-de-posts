import { Link } from "react-router-dom";
import { User, Calendar, ArrowRight } from "lucide-react";
import "../styles/PostCard.css";

function PostCard({ post }) {
    // Formatar data (usando timestamp como base)
    const formatDate = (id) => {
        const date = new Date(Date.now() - (id * 100000)); // Simulação de data
        return date.toLocaleDateString('pt-BR', { 
            day: 'numeric', 
            month: 'short' 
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
                        <span>{formatDate(post.id)}</span>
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
        </article>
    );
}

export default PostCard;