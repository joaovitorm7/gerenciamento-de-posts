import { useState } from "react";
import { createPost } from "../services/api";
import { usePosts } from "../contexts/PostsContext";
import { useNavigate } from "react-router-dom";
import { 
    PenTool, 
    Type, 
    FileText, 
    Send, 
    Loader2,
    CheckCircle 
} from "lucide-react";
import "../styles/CriarPost.css";

function CreatePost() {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const navigate = useNavigate();
    const { addLocalPost } = usePosts();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const newPost = {
            title,
            body,
            userId: 1,
            createdAt: Date.now()
        };
        addLocalPost(newPost);

        try {
            const response = await createPost(newPost);
            console.log(response);

            addLocalPost(newPost);
            setIsSuccess(true);
            
            setTimeout(() => {
                navigate("/");
            }, 1500);
        } catch (error) {
            alert("Erro ao criar post!");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="create-post success">
                <div className="success-content">
                    <CheckCircle size={64} />
                    <h2>Post criado com sucesso!</h2>
                    <p>Redirecionando para a página inicial...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="create-post">
            <div className="create-post-container">
                <div className="create-post-header">
                    <PenTool size={32} />
                    <h1 className="create-post-title">Criar Novo Post</h1>
                    <p className="create-post-subtitle">Compartilhe suas ideias com o mundo</p>
                </div>

                <form onSubmit={handleSubmit} className="form">
                    <div className="form-group">
                        <label htmlFor="title" className="form-label">
                            <Type size={16} />
                            Título
                        </label>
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
                        <label htmlFor="body" className="form-label">
                            <FileText size={16} />
                            Conteúdo
                        </label>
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
                        {isSubmitting ? (
                            <>
                                <Loader2 size={16} className="button-spinner" />
                                Salvando...
                            </>
                        ) : (
                            <>
                                <Send size={16} />
                                Publicar Post
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default CreatePost;