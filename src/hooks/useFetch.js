
import { useState, useEffect } from "react";

const CACHE_DURATION = 30 * 60 * 1000; // 30 דקות

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!url) {
      setError("לא הוגדר מפתח API בקובץ .env");
      setLoading(false);
      return;
    }

    let isActive = true;

    async function fetchData() {
      setLoading(true);
      setError("");

      try {
        const cacheKey = "news-cache:top-headlines-us-30";
        const cachedData = localStorage.getItem(cacheKey);

        // קודם בודקים אם יש מידע שמור
        if (cachedData) {
          const cached = JSON.parse(cachedData);

          const isFresh =
            Date.now() - cached.timestamp < CACHE_DURATION;

          if (isFresh && Array.isArray(cached.data)) {
            if (isActive) {
              setData(cached.data);
              setLoading(false);
            }
            return;
          }
        }

        // אם אין מידע שמור, פונים לשרת
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("שגיאה בקבלת הנתונים מהשרת");
        }

        const result = await response.json();

        if (result.status !== "ok") {
          throw new Error(result.message || "טעינת החדשות נכשלה");
        }

        const articles = result.articles || [];

        // שמירת הנתונים ב-LocalStorage
        localStorage.setItem(
          cacheKey,
          JSON.stringify({
            timestamp: Date.now(),
            data: articles
          })
        );

        if (isActive) {
          setData(articles);
        }

      } catch (err) {
        if (isActive) {
          setError(err.message);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      isActive = false;
    };

  }, [url]);

  return { data, loading, error };
}

export default useFetch;
