import ReactDOM from 'react-dom/client';
import './index.css';
import HomePage from './pages/homepage';
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import AboutUsPage from './pages/aboutuspage';
import ContactPage from './pages/contactpage';
import TermsAndConditionsPage from './pages/termsandconditionspage';
import QuotationPage from './pages/quotationpage';
import Page from './pages/page';
import TestPage from './pages/testpage';

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
    <BrowserRouter basename={process.env.PUBLIC_URL}>
        <Routes>
            <Route path="/" element={<Page><HomePage /></Page>} />
            <Route path="/overons" element={<Page><AboutUsPage /></Page>} />
            <Route path="/contact" element={<Page><ContactPage /></Page>} />
            <Route path="/algemenevoorwaarden" element={<Page><TermsAndConditionsPage /></Page>} />
            <Route path="/offerte" element={<Page><QuotationPage /></Page>} />
            <Route path="/test" element={<Page><TestPage /></Page>} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    </BrowserRouter>,
);
