import { useState } from "react";
import { createPost } from "../services/api";
import { usePosts } from "../contexts/PostsContext";
import { useNavigate } from "react-router-dom";
import "../styles/CriarPost.css";

function CreatePost() {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();
    const { addLocalPost } = usePosts();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const newPost = {
            title,
            body,
            userId: 1
        };

        try {
            const response = await createPost(newPost);
            console.log(response);

            addLocalPost(newPost)

            alert("Post criado com sucesso!");
            navigate("/");
        } catch (error) {
            alert("Erro ao criar post!");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="create-post">
            <div className="create-post-container">
                <div className="create-post-header">
                    <h1 className="create-post-title">Criar Novo Post</h1>
                    <p className="create-post-subtitle">Compartilhe suas ideias com o mundo</p>
                </div>

                <form onSubmit={handleSubmit} className="form">
                    <div className="form-group">
                        <label htmlFor="title" className="form-label">Título</label>
                        <input
                            id="title"
                            type="text"
                            className="form-input"
                            placeholder="Digite um título interessante..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="body" className="form-label">Conteúdo</label>
                        <textarea
                            id="body"
                            className="form-textarea"
                            placeholder="Digite o conteúdo do seu post..."
                            value={body}
                            onChange={(e) => setBody(e.target.value)}
                            required
                            rows="8"
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="form-button"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Salvando..." : " Salvar Post"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default CreatePost;