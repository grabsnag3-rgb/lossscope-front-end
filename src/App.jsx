import { BrowserRouter, Routes, Route } from "react-router-dom";
import PageList from "./pages/PageListTemp";
import PageDetail from "./pages/PageDetail";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PageList />} />
        <Route path="/:slug" element={<PageDetail />} />
      </Routes>
    </BrowserRouter>
  );
}