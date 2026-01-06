import { BrowserRouter, Routes, Route } from "react-router-dom";
import BlogPage from "./pages/BlogPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Single blog page */}
        <Route path="/blog/:slug" element={<BlogPage />} />

        {/* Temporary fallback */}
        <Route
          path="*"
          element={<div style={{ padding: "2rem" }}>Page not found</div>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
