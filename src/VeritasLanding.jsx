import { useState, useEffect } from "react";
import useSiteLanguage from "./hooks/useSiteLanguage.js";
import NumbersFromClaims from "./components/NumbersFromClaims.jsx";
import TopBar from "./landing/TopBar.jsx";
import Hero from "./landing/Hero.jsx";
import EnterpriseStart from "./landing/EnterpriseStart.jsx";
import PlainLanguageGuide from "./landing/PlainLanguageGuide.jsx";
import AmlKycPocConversion from "./landing/AmlKycPocConversion.jsx";
import ControlFlowSnapshot from "./landing/ControlFlowSnapshot.jsx";
import ArchitectureOverview from "./landing/ArchitectureOverview.jsx";
import ReviewEvidenceSnapshot from "./landing/ReviewEvidenceSnapshot.jsx";
import ResearchMediaPreview from "./landing/ResearchMediaPreview.jsx";
import RouteGuide from "./landing/RouteGuide.jsx";
import Idea from "./landing/Idea.jsx";
import FinalContactCta from "./landing/FinalContactCta.jsx";
import FooterArea from "./landing/FooterArea.jsx";
import "./VeritasLanding.css";

export default function VeritasLanding() {
  const [lang, setLang] = useSiteLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => {
      const id = window.location.hash.slice(1);
      if (id) {
        setMenuOpen(false);
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  return (
    <>
      <div className="ve grain">
        <TopBar lang={lang} setLang={setLang} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <main>
          <Hero lang={lang} />
          <EnterpriseStart lang={lang} />
          <PlainLanguageGuide lang={lang} />
          <ControlFlowSnapshot lang={lang} />
          <ArchitectureOverview lang={lang} />
          <AmlKycPocConversion lang={lang} />
          <ReviewEvidenceSnapshot lang={lang} />
          <ResearchMediaPreview lang={lang} />
          <RouteGuide lang={lang} />
          <Idea lang={lang} />
          <NumbersFromClaims lang={lang} />
          <FinalContactCta lang={lang} />
        </main>
        <FooterArea lang={lang} />
      </div>
    </>
  );
}
