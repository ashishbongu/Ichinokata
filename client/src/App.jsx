import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Explore from "./pages/Forge";
import Quiz from "./pages/Quiz";
import Flashcards from "./pages/Flashcards"; 
import Results from "./pages/Results";


export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/flashcards" element={<Flashcards />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}