import ReactDOM from 'react-dom/client';
import './index.css';
import HomePage from './pages/homepage';
import { BrowserRouter, Routes, Route } from "react-router";
const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  </BrowserRouter>,
);
