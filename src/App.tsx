import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import AnimeDetail from "@/pages/anime-detail";
import AnimeHome from "@/pages/anime-home";
import Layout from "@/layout";

function App() {
  return (
    <>
      <div>
        <BrowserRouter>
          <Routes>
            {/* Redirect root path to /anime */}
            <Route path="/" element={<Navigate to="/anime" replace />} />
            <Route path="/anime" element={<Layout />}>
              <Route index element={<AnimeHome />} />
              <Route path="detail/:id" element={<AnimeDetail />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
