import ReactDOM from 'react-dom/client';
import './index.css';
import HomePage from './pages/homepage';
import { BrowserRouter, Routes, Route } from "react-router";
import AboutUsPage from './pages/aboutuspage';
import ContactPage from './pages/contactpage';
import TermsAndConditionsPage from './pages/termsandconditionspage';
import QuotationPage from './pages/quotationpage';
const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/aboutus" element={<AboutUsPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/termsandconditions" element={<TermsAndConditionsPage />} />
      <Route path="/quotation" element={<QuotationPage />} />

    </Routes>
  </BrowserRouter>,
);
