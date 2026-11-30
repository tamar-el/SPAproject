
import { Newspaper } from "lucide-react";
import NewsStory from "./NewsStory";

function NewsList({
  stories,
  loading,
  error,
  onStoryClick
}) {

  // בזמן טעינת הנתונים
  if (loading) {
    return (
      <div className="state-message">
        <span className="loader"></span>
        <p>Loading...</p>
        <span className="muted">
          טוענים את החדשות האחרונות
        </span>
      </div>
    );
  }

  // במקרה של שגיאה
  if (error) {
    return (
      <div className="state-message">
        <Newspaper size={34} />
        <h2>לא הצלחנו לטעון את החדשות</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <section>

      <div className="section-heading">
        <div>
          <span className="eyebrow">
            מתעדכנים יחד
          </span>

          <h1>החדשות האחרונות</h1>

          <p>כל מה שקורה, במקום אחד.</p>
        </div>

        <span className="story-count">
          {stories.length} כתבות
        </span>
      </div>

      {stories.length === 0 ? (
        <div className="empty-state">
          עדיין אין כתבות להצגה
        </div>
      ) : (

        <div className="news-grid">

          {stories.map((story, index) => (
            <NewsStory
              key={
                story.id ||
                story.url ||
                `${story.title}-${index}`
              }
              author={story.author}
              title={story.title}
              urlToImage={story.urlToImage}
              onClick={() => onStoryClick(story)}
            />
          ))}

        </div>

      )}

    </section>
  );
}

export default NewsList;
