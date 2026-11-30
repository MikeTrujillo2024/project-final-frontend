import { useContext } from "react";
import CurrentUserContext from "../../../contexts/CurrentUserContext";
import NotAviable from "../../../images/notAviable.svg";
export default function NewsCard({
  article,
  isSaved,
  onSave,
  isSavedPage,
  onRemove,
}) {
  const { isLoggedIn } = useContext(CurrentUserContext);
  const formataDate = (date) => {
    return new Date(date).toLocaleDateString("es-MX", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const cleanText = (text) => {
    return text
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  };
  return (
    <article className="cards__card">
      <div className={isSavedPage ? "cards__wrapper_saved" : "cards__wrapper"}>
        {isSavedPage ? (
          <>
            <div className="cards__tag">
              <span className="cards__tag-text">{article.keyword}</span>
            </div>
            <div className="cards__wrapper-trash">
              <button
                type="button"
                aria-label="Eliminar artículo"
                className="cards__button-remove"
                onClick={() => onRemove(article)}
              ></button>
              <span className="cards__tooltip cards__tooltip_saved">
                Eliminar
              </span>
            </div>
          </>
        ) : (
          <>
            <button
              type="button"
              aria-label="Guardar artículo"
              className={`cards__button-save ${isSaved ? "cards__button-save_active" : ""}`}
              onClick={() => isLoggedIn && onSave(article)}
            ></button>
            {!isLoggedIn && (
              <span className="cards__tooltip">Inicia sesión para guardar</span>
            )}
          </>
        )}
      </div>
      <a
        href={article.url || article.link}
        target="_blank"
        className="cards__link-image"
        rel="noopener noreferrer"
      >
        <img
          src={article.urlToImage || article.image || NotAviable}
          alt={article.title}
          className="cards__img"
        />
        <div className="cards__info">
          <time className="cards__date">
            {formataDate(article.publishedAt || article.date)}
          </time>
          <h3 className="cards__title-info">{article.title}</h3>
          <p className="cards__detail">
            {cleanText(article.description || article.text || "")}
          </p>
          <p className="cards__footer">
            {article.source.name || article.source}
          </p>
        </div>
      </a>
    </article>
  );
}
