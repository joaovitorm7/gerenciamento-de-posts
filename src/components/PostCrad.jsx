import { Link } from "react-router-dom";
import "../styles/PostCard.css";

function PostCard({ post }) {
    return (
        <article className="card">
            <div className="card-content">
                <h3 className="card-title">{post.title}</h3>
                <p className="card-body">{post.body}</p>
            </div>
            <Link to={`/post/${post.id}`} className="card-link">
                Ver Detalhes →
            </Link>
        </article>
    );
}

export default PostCard;