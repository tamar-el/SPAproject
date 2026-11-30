
import { useRef, useState, useContext } from "react";
import {
  ImagePlus,
  Send,
  CheckCircle2
} from "lucide-react";

import { NewsContext } from "../context/NewsContext";

function CreateStory({ onStoryCreated }) {

  // יצירת Refs לכל השדות
  const titleRef = useRef(null);
  const authorRef = useRef(null);
  const descriptionRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);

  // הודעת הצלחה
  const [success, setSuccess] = useState(false);

  const [formError, setFormError] = useState("");

  // קבלת פונקציית ההוספה מה-Context
  const { addStory } = useContext(NewsContext);

  function handleSubmit(event) {
    event.preventDefault();

    setSuccess(false);
    setFormError("");

    // קריאת הערכים מתוך ה-Refs
    const title = titleRef.current.value.trim();
    const author = authorRef.current.value.trim();
    const description =
      descriptionRef.current.value.trim();
    const content = contentRef.current.value.trim();

    const file = imageRef.current.files[0];

    // בדיקת שדות חובה
    if (!title || !author || !description || !content) {
      setFormError("יש למלא את כל השדות המסומנים בכוכבית.");
      return;
    }

    // יצירת אובייקט כתבה
    const newStory = {
      author,
      title,
      description,
      content,
      urlToImage: file
        ? URL.createObjectURL(file)
        : "",
      publishedAt: new Date().toISOString(),
      url: ""
    };

    // הוספת הכתבה ל-Context
    addStory(newStory);

    // ניקוי הטופס
    event.currentTarget.reset();

    // הצגת הודעת הצלחה
    setSuccess(true);

    // מיקוד בשדה הראשון
    titleRef.current.focus();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  return (
    <section className="create-page">

      <div className="form-heading">

        <span className="eyebrow">
          הקול שלכם נשמע
        </span>

        <h1>יצירת כתבה חדשה</h1>

        <p>
          שתפו את הקוראים בסיפור או בידיעה מעניינת.
        </p>

      </div>

      {success && (
        <div className="success-message">

          <CheckCircle2 size={20} />

          הכתבה נוספה בהצלחה!
          היא מופיעה בראש רשימת החדשות.

          <button
            type="button"
            onClick={onStoryCreated}
          >
            צפייה בכתבה
          </button>

        </div>
      )}

      {formError && (
        <div className="form-error">
          {formError}
        </div>
      )}

      <form
        className="story-form"
        onSubmit={handleSubmit}
      >

        <label>
          כותרת הכתבה *
          <input
            ref={titleRef}
            type="text"
            placeholder="כתבו כותרת מעניינת..."
            required
          />
        </label>

        <label>
          שם הכותב *
          <input
            ref={authorRef}
            type="text"
            placeholder="שם הכותב או המקור"
            required
          />
        </label>

        <label>
          תיאור קצר *
          <textarea
            ref={descriptionRef}
            rows="3"
            placeholder="כמה מילים על הכתבה..."
            required
          />
        </label>

        <label>
          תוכן הכתבה *
          <textarea
            ref={contentRef}
            rows="7"
            placeholder="כתבו כאן את תוכן הכתבה..."
            required
          />
        </label>

        <label className="file-label">

          <span>תמונה לכתבה</span>

          <span className="file-drop">
            <ImagePlus size={22} />
            בחירת תמונה מהמחשב
          </span>

          <input
            ref={imageRef}
            type="file"
            accept="image/*"
          />

          <small>
            אפשר להשאיר ריק ולהשתמש בתמונת ברירת המחדל.
          </small>

        </label>

        <button
          className="submit-button"
          type="submit"
        >
          <Send size={18} />
          פרסום הכתבה
        </button>

      </form>

    </section>
  );
}

export default CreateStory;
