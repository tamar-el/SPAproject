
import {
  ArrowRight,
  UserRound,
  CalendarDays
} from "lucide-react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80";

function StoryDetails({ story, onBack }) {

  const image = story.urlToImage || FALLBACK_IMAGE;

  const content =
    story.content ||
    story.description ||
    "לא נוסף תוכן מלא לכתבה זו.";

  return (
    <article className="details-page">

      <button
        className="back-button"
        onClick={onBack}
      >
        <ArrowRight size={18} />
        חזרה לכל החדשות
      </button>

      <div className="details-hero">
        <img
          src={image}
          alt=""
          onError={(event) => {
            event.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
      </div>

      <div className="details-content">

        <span className="eyebrow">
          כתבה מיוחדת
        </span>

        <h1>{story.title || "ללא כותרת"}</h1>

        <div className="details-meta">

          <span>
            <UserRound size={16} />
            {story.author || "מערכת החדשות"}
          </span>

          {story.publishedAt && (
            <span>
              <CalendarDays size={16} />
              {new Date(story.publishedAt)
                .toLocaleDateString("he-IL")}
            </span>
          )}

        </div>

        {story.description && (
          <p className="details-description">
            {story.description}
          </p>
        )}

        <div className="article-text">
          {content}
        </div>

        {story.url && (
          <a
            className="source-link"
            href={story.url}
            target="_blank"
            rel="noreferrer"
          >
            לקריאת המקור
          </a>
        )}

      </div>

    </article>
  );
}

export default StoryDetails;
