import ReactDOM from 'react-dom/client';
import './index.css';
import HomePage from './homepage';
import { BrowserRouter, Routes, Route } from "react-router";
import AboutUsPage from './aboutuspage';
import ContactPage from './contactpage';
import TermsAndConditionsPage from './termsandconditionspage';
import QuotationPage from './quotationpage';
import Page from './page';
import TestPage from './testpage';

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Page><HomePage /></Page>} />
            <Route path="/overons" element={<Page><AboutUsPage /></Page>} />
            <Route path="/contact" element={<Page><ContactPage /></Page>} />
            <Route path="/algemenevoorwaarden" element={<Page><TermsAndConditionsPage /></Page>} />
            <Route path="/offerte" element={<Page><QuotationPage /></Page>} />
            <Route path="/test" element={<Page><TestPage /></Page>} />
        </Routes>
    </BrowserRouter>,
);
