import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TemplateSelection from "./components/TemplateSelection";
import PortfolioForm from "./components/PortfolioForm";
import ProfessionalsList from "./pages/ProfessionalsList";
import PortfolioPage from "./pages/PortfolioPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TemplateSelection />} />
        <Route path="/form/:templateId" element={<PortfolioForm />} />
        <Route path="/professionals" element={<ProfessionalsList />} />
        <Route path="/portfolio/:id" element={<PortfolioPage />} />
        <Route path="/edit/:id" element={<PortfolioForm editMode={true} />} />
      </Routes>
    </Router>
  );
}
