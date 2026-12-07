import NewsCard from "../../components/ComponentsMain/Cards/NewsCard";
export default function SavedNewsCards({ savedArticles, handleRemoveArticle }) {


  return (
    <section className="cards cards_saved">
      <div className="cards__card-list cards__card-list_saved">
        {savedArticles.length === 0 ? (
          <p className="cards__empty">
            No has guardado ningún artículo todavía
          </p>
        ) : (
          savedArticles.map((article) => (
            <NewsCard
              key={article._id}
              article={article}
              isSaved={true}
              isSavedPage={true}
              onRemove={handleRemoveArticle}
            />
          ))
        )}
      </div>
    </section>
  );
}
