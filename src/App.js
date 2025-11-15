import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SubmitIdea from "./pages/SubmitIdea/SubmitIdea";
import Integration from "./pages/Integration";
import Chatbot from "./pages/Chatbot";
import GrowthMirror from "./pages/GrowthMirror";
import About from "./pages/About";
import AllowedDuplicate from "./pages/SubmitIdea/AllowedDuplicate";
import Duplicate from "./pages/SubmitIdea/Duplicate";
import NoSimilarity from "./pages/SubmitIdea/NoSimilarity";
import PartialMatch from "./pages/SubmitIdea/PartialMatch";
import AnalysisReport from "./pages/AnalysisReport";
import InspirationVisual from "./pages/InspirationVisual";
import MergeProjects from "./pages/MergeProjects";
import InstitutionalImpact from "./pages/InstitutionalImpact";




// نغلفها داخل مكوّن فرعي عشان نتحكم بالهيدر والفوتر حسب الصفحة
function Layout() {
  const location = useLocation();

  // الصفحات اللي نبي نخفي فيها الهيدر والفوتر
  const hideLayout =
    location.pathname === "/login" || location.pathname === "/register";

  return (
    <>
      {!hideLayout && <Navbar />}  {/* ✅ يظهر في كل الصفحات إلا login/register */}
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/submitidea" element={<SubmitIdea />} />
        <Route path="/integration" element={<Integration />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/growthmirror" element={<GrowthMirror />} />
        <Route path="/about" element={<About/>} />
        <Route path="/allowedduplicate" element={<AllowedDuplicate />} />
        <Route path="/duplicate" element={<Duplicate />} />
        <Route path="/nosimilarity" element={<NoSimilarity />} />
        <Route path="/partialmatch" element={<PartialMatch />} />
        <Route path="/analysis-report" element={<AnalysisReport />} />
        <Route path="/visual-inspiration" element={<InspirationVisual />} />
        <Route path="/merge-projects" element={<MergeProjects />} />
        <Route path="/InstitutionalImpact" element={<InstitutionalImpact/>} />


      </Routes>

      {!hideLayout && <Footer />}  {/* ✅ نفس الشي للفوتر */}
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>

  );
}

export default App;
