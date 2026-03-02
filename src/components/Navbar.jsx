import { Link } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import { Home, Plus, Moon, Sun, BookOpen } from "lucide-react"; 
import "../styles/Navbar.css";

function Navbar() {
    const { isDark, toggleTheme } = useTheme();

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <BookOpen size={24} />
                    <span>MeusPosts</span>
                </Link>
                
                <div className="navbar-actions">
                    <Link to="/" className="navbar-link">
                        <Home size={18} />
                        <span>Home</span>
                    </Link>
                    
                    <Link to="/create" className="navbar-link navbar-link-primary">
                        <Plus size={18} />
                        <span>Novo Post</span>
                    </Link>
                    
                    <button 
                        onClick={toggleTheme} 
                        className="theme-toggle"
                        aria-label="Alternar tema"
                    >
                        {isDark ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;