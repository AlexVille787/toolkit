import { Routes, Route, Link, NavLink } from "react-router-dom";
import HomePage from "./pages/HomePage";
import MovieDetailsPage from "./pages/MovieDetailsPage";
import FavoritesPage from "./pages/FavoritesPage";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "15px 20px",
          backgroundColor: "#242424",
          color: "white",
        }}
      >
        <h2 style={{ margin: 0 }}>Movie Search</h2>
        <nav style={{ display: "flex", gap: "20px" }}>
          <NavLink
            to="/"
            style={({ isActive }) => ({
              color: isActive ? "#4caf50" : "white",
              textDecoration: "none",
            })}
          >
            Главная
          </NavLink>
          <NavLink
            to="/favorites"
            style={({ isActive }) => ({
              color: isActive ? "#4caf50" : "white",
              textDecoration: "none",
            })}
          >
            Избранное
          </NavLink>
        </nav>
      </header>

      <main style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movie/:id" element={<MovieDetailsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
