import VeritasLanding from "./VeritasLanding.jsx";
import AmlKycPocPage from "./pages/AmlKycPocPage.jsx";
import ConceptsPage from "./pages/ConceptsPage.jsx";
import ReviewersPage from "./pages/ReviewersPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import DemoPage from "./pages/DemoPage.jsx";
import EnterprisePage from "./pages/EnterprisePage.jsx";
import GlossaryPage from "./pages/GlossaryPage.jsx";
import HowItWorksPage from "./pages/HowItWorksPage.jsx";
import FaqPage from "./pages/FaqPage.jsx";
import AgentDojoBenchmarkPage from "./pages/AgentDojoBenchmarkPage.jsx";
import ResearchMediaPage from "./pages/ResearchMediaPage.jsx";
import useRouteMeta from "./hooks/useRouteMeta.js";

const routes = {
  "/": VeritasLanding,
  "/enterprise": EnterprisePage,
  "/how-it-works": HowItWorksPage,
  "/demo": DemoPage,
  "/aml-kyc-poc": AmlKycPocPage,
  "/concepts": ConceptsPage,
  "/glossary": GlossaryPage,
  "/faq": FaqPage,
  "/benchmark/agentdojo-banking": AgentDojoBenchmarkPage,
  "/reviewer": ReviewersPage,
  "/reviewers": ReviewersPage,
  "/research-media": ResearchMediaPage,
  "/contact": ContactPage,
};

export default function App() {
  const path = useRouteMeta();
  const Page = routes[path] || VeritasLanding;

  return <Page />;
}
