
import { createContext, useState } from "react";
import useFetch from "../hooks/useFetch";

export const NewsContext = createContext();

const apiKey = import.meta.env.VITE_NEWS_API_KEY;

const newsUrl = apiKey
  ? `https://newsapi.org/v2/top-headlines?country=us&pageSize=30&apiKey=${apiKey}`
  : "";

export function NewsProvider({ children }) {

  // קבלת החדשות באמצעות ה-Custom Hook
  const { data, loading, error } = useFetch(newsUrl);

  // כתבות שנוצרו באופן ידני
  const [createdStories, setCreatedStories] = useState([]);

  // פונקציה להוספת כתבה חדשה
  function addStory(newStory) {
    setCreatedStories((prevStories) => [
      {
        ...newStory,
        id: `created-${Date.now()}`
      },
      ...prevStories
    ]);
  }

  // שילוב הכתבות מה-API עם הכתבות הידניות
  const stories = [
    ...createdStories,
    ...(data || [])
  ];

  return (
    <NewsContext.Provider
      value={{
        stories,
        loading,
        error,
        addStory
      }}
    >
      {children}
    </NewsContext.Provider>
  );
}
