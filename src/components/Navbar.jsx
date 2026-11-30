
import { Home, PenLine } from "lucide-react";

function Navbar({
  currentScreen,
  onHomeClick,
  onCreateClick
}) {
  return (
    <nav className="navbar">
      <div className="nav-inner">

        <button
          className={
            `nav-link ${
              currentScreen === "home" ||
              currentScreen === "details"
                ? "active"
                : ""
            }`
          }
          onClick={onHomeClick}
        >
          <Home size={17} />
          ראשי
        </button>

        <button
          className={
            `nav-link ${
              currentScreen === "create" ? "active" : ""
            }`
          }
          onClick={onCreateClick}
        >
          <PenLine size={17} />
          יצירת כתבה
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
