import { createContext, useContext, useState, useEffect } from "react";

const PostsContext = createContext();

export function PostsProvider({ children }) {
    const [localPosts, setLocalPosts] = useState([]);

    // Carrega posts do localStorage quando o app inicia
    useEffect(() => {
        const savedPosts = localStorage.getItem("localPosts");
        if (savedPosts) {
            setLocalPosts(JSON.parse(savedPosts));
        }
    }, []);

    // Salva posts no localStorage sempre que localPosts mudar
    useEffect(() => {
        localStorage.setItem('localPosts', JSON.stringify(localPosts));
    }, [localPosts]);

    const addLocalPost = (post) => {
        const newPost = {
            ...post,
            id: Date.now(),
            userId: post.userId ?? 1,
            createdAt: Date.now()
        };
        setLocalPosts(prev => [newPost, ...prev]);
        return newPost;
    };

    // Função para deletar um post localmente
    const deleteLocalPost = (postId) => {
        setLocalPosts(prev => prev.filter(post => post.id !== postId));
    }; 


    return (
        <PostsContext.Provider value={{ localPosts, addLocalPost, deleteLocalPost }}>
            {children}
        </PostsContext.Provider>
    );

}

export function usePosts() {
    return useContext(PostsContext);
}