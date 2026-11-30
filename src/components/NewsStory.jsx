
import { ArrowLeft, UserRound } from "lucide-react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=900&q=80";

function NewsStory({
  author,
  title,
  urlToImage,
  onClick
}) {
  return (
    <button
      className="story-card"
      onClick={onClick}
      type="button"
    >
      <div className="story-image-wrap">

        <img
          className="story-image"
          src={urlToImage || FALLBACK_IMAGE}
          alt=""
          onError={(event) => {
            event.currentTarget.src = FALLBACK_IMAGE;
          }}
        />

        <span className="image-label">חדשות</span>
      </div>

      <div className="story-card-body">

        <div className="story-author">
          <UserRound size={14} />
          {author || "מערכת החדשות"}
        </div>

        <h2>{title || "ללא כותרת"}</h2>

        <span className="read-more">
          לכתבה המלאה
          <ArrowLeft size={16} />
        </span>

      </div>
    </button>
  );
}

export default NewsStory;
