import { useContext, useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import { removeToken } from "../../utils/token";

export default function Header({ onOpenPopup, sigInPopup, setSavedArticles }) {
  const { isLoggedIn, setIsLoggedIn, user, setUser } = useContext(CurrentUserContext);
  // menu Movil
  const [isMenuOpen, setisMenuOpen] = useState(false);
  const location = useLocation();
  const isSavedNews = location.pathname === "/saved-news";

  const navigate = useNavigate();

  function logOut(){
    removeToken();
    setIsLoggedIn(false);
    setUser(null);
    setSavedArticles([]);
    setisMenuOpen(false);
    navigate("/");
  }
  
  return (
    <header
      className={`header ${isMenuOpen ? "header_active" : ""}  ${isSavedNews ? "header_theme_saved-news header__news" : ""}`}
    >
      <Link
        to="/"
        className={`header__logo ${isMenuOpen ? "header__words-white" : ""} `}
      >
        NewsExplorer
      </Link>
      <button
        className="header__button-movil"
        aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={isMenuOpen}
        onClick={() => setisMenuOpen(!isMenuOpen)}
      >
        <span
          className={`header__menu-line  ${isMenuOpen ? "header__menu-line_active header__menu-line_first " : "header__menu-line_dark"} ${!isSavedNews ? "header__menu-line_light" : ""}`}
        ></span>
        <span
          className={`header__menu-line  ${isMenuOpen ? "header__menu-line_active header__menu-line_second" : "header__menu-line_dark"}  ${!isSavedNews ? "header__menu-line_light" : ""}`}
        ></span>
      </button>
      <nav className="header__navigation">
        <Link
          className={`header__link ${!isSavedNews ? "header__link_active " : "header__color"}`}
          to="/"
        >
          Inicio
        </Link>
        {isLoggedIn && (
          <>
            <Link
              className={`header__link ${isSavedNews ? "header__link_active header__color " : ""}`}
              to="/saved-news"
            >
              Artículos guardados
            </Link>
            <button
              className={`header__button header__button-user ${isSavedNews ? "header__button_news" : ""}`}
              onClick={logOut}
            >
              {user}
            </button>
          </>
        )}
        {!isLoggedIn && (
          <button
            className="header__button"
            onClick={() => onOpenPopup(sigInPopup)}
          >
            Iniciar sesión
          </button>
        )}
      </nav>
      {isMenuOpen && (
        <div
          className={`header__movil  ${isSavedNews ? "header_theme_saved-news header__news" : ""}`}
        >
          <nav className="header__navigation-movil">
            <Link
              className={`header__link ${!isSavedNews ? "header__link_active" : ""}`}
              to="/"
            >
              Inicio
            </Link>
            {isLoggedIn && (
              <>
                <Link
                  className={`header__link ${isSavedNews ? "header__link_active" : ""}`}
                  to="/saved-news"
                >
                  Artículos guardados
                </Link>
                <button
                  className="header__button header__button-user"
                  onClick={logOut}
                >
                  {user}
                </button>
              </>
            )}
            {!isLoggedIn && (
              <button
                className="header__button"
                onClick={() => onOpenPopup(sigInPopup)}
              >
                Iniciar sesión
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
