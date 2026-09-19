import ReactDOM from 'react-dom/client';
import './index.css';
import HomePage from './pages/homepage';
import { BrowserRouter, Routes, Route } from "react-router";
import AboutUsPage from './pages/aboutuspage';
import ContactPage from './pages/contactpage';
import TermsAndConditionsPage from './pages/termsandconditionspage';
import QuotationPage from './pages/quotationpage';
import Page from './pages/page';

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Page><HomePage /></Page>} />
            <Route path="/aboutus" element={<Page><AboutUsPage /></Page>} />
            <Route path="/contact" element={<Page><ContactPage /></Page>} />
            <Route path="/termsandconditions" element={<Page><TermsAndConditionsPage /></Page>} />
            <Route path="/quotation" element={<Page><QuotationPage /></Page>} />
        </Routes>
    </BrowserRouter>,
);
