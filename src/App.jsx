
import { useState, useContext } from "react";
import { Newspaper } from "lucide-react";

import { NewsContext } from "./context/NewsContext.jsx";

import Navbar from "./components/Navbar.jsx";
import NewsList from "./components/NewsList.jsx";
import StoryDetails from "./components/StoryDetails.jsx";
import CreateStory from "./components/CreateStory.jsx";

function App() {

  // המסך הנוכחי
  const [currentScreen, setCurrentScreen] = useState("home");

  // הכתבה שנבחרה
  const [selectedStory, setSelectedStory] = useState(null);

  // קבלת הנתונים מה-Context
  const { stories, loading, error } =
    useContext(NewsContext);

  // מעבר לכתבה מורחבת
  function openStory(story) {
    setSelectedStory(story);
    setCurrentScreen("details");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // חזרה לדף הראשי
  function goHome() {
    setSelectedStory(null);
    setCurrentScreen("home");
  }

  return (
    <div className="app-shell">

      <header className="site-header">

        <div className="header-inner">

          <div className="brand">

            <span className="brand-icon">
              <Newspaper size={25} />
            </span>

            <span>
              חדשות
              <span className="brand-accent">
                {" "}היום
              </span>
            </span>

          </div>

          <span className="header-tagline">
            הסיפורים שחשוב להכיר
          </span>

        </div>

      </header>

      <Navbar
        currentScreen={currentScreen}
        onHomeClick={goHome}
        onCreateClick={() => setCurrentScreen("create")}
      />

      <main className="main-content">

        {currentScreen === "home" && (
          <NewsList
            stories={stories}
            loading={loading}
            error={error}
            onStoryClick={openStory}
          />
        )}

        {currentScreen === "details" &&
          selectedStory && (
            <StoryDetails
              story={selectedStory}
              onBack={goHome}
            />
          )}

        {currentScreen === "create" && (
          <CreateStory
            onStoryCreated={goHome}
          />
        )}

      </main>

      <footer className="site-footer">

        <span>חדשות היום</span>

        <span>כל הסיפורים במקום אחד</span>

      </footer>

    </div>
  );
}

export default App;
