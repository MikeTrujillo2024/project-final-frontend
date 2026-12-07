import { useState } from "react";
import Preloader from "../../Preloader/Preloader";
import NotFound from "../../NotFound/NotFound";
import NewsCard from "./NewsCard";
import { CARDS_PER_PAGE } from "../../../utils/constants";
export default function NewsCardList({
  searchId,
  articles,
  onSave,
  savedArticles,
  onRemove,
  hasSearched,
  isLoading,
  error,
}) {
  // controla la cantidad de tarjetas visibles
  const [visibleCards, setVisibleCards] = useState({
  searchId,
  count: CARDS_PER_PAGE,
});

  // Reinicia la cantidad de tarjetas cuando cambia la búsqueda
  const currentVisibleCards =
  visibleCards.searchId === searchId
    ? visibleCards.count
    : CARDS_PER_PAGE;

    const showcards = articles.slice(0, currentVisibleCards);

  const handleShowMore = () => {
   setVisibleCards((prev) => ({
    searchId,
    count:
      (prev.searchId === searchId ? prev.count : CARDS_PER_PAGE) +
      CARDS_PER_PAGE,
  }));
  };

  return (
    <section className="cards">
      {isLoading ? (
        <Preloader />
      ) : error ? (
        <p>{error}</p>
      ) : !hasSearched ? null : articles.length === 0 ? (
        <NotFound />
      ) : (
        <>
          <div className="cards__title-wrapper">
            <h2 className="cards__title">Resultado de búsqueda</h2>
          </div>
          <div className="cards__card-list">
            {showcards.map((article) => (
              <NewsCard
                key={article.url}
                article={article}
                isSaved={savedArticles.some(
                  (savedArticle) =>
                    (savedArticle.link || savedArticle.url) === article.url,
                )}
                onSave={onSave}
                onRemove={onRemove}
              />
            ))}
          </div>
          {currentVisibleCards  < articles.length && (
            <div className="cards__wrapper-button">
              <button className="cards__button-more" onClick={handleShowMore}>
                Mostrar más
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
