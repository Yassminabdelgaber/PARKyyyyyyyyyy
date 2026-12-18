import { useLang } from "../i18n/LangContext.jsx";
import Reveal from "./Reveal/Reveal.jsx";
import { Link } from "react-router-dom";
import "./AboutParky.css";

export default function AboutParky() {
  const { isRTL } = useLang();
  const copy = isRTL ? {
    eyebrow: "عن باركي",
    title: "مساحة أذكى",
    accent: "لتجربة ركن أسهل",
    description: "باركي بتقرّب السائقين من جراجك؛ ظهور أوضح، وصول أسهل، وإدارة أكثر تنظيمًا لطلبات الحجز — كل ده في تجربة واحدة.",
    primary: "انضم كشريك",
    secondary: "اكتشف المميزات",
    imageAlt: "جراج باركي حديث بسيارات فاخرة وإضاءة وردية",
    proof: "كل تفاصيل جراجك… في مكان واحد",
  } : {
    eyebrow: "ABOUT PARKY",
    title: "A smarter space",
    accent: "for easier parking",
    description: "Parky brings drivers closer to your garage with better visibility, easier discovery, and a more organized way to manage booking requests — all in one experience.",
    primary: "Become a partner",
    secondary: "Explore features",
    imageAlt: "Modern Parky parking garage with premium cars and pink lighting",
    proof: "Your garage, easier to discover",
  };

  return (
    <section className={`about-parky ${isRTL ? "about-parky--rtl" : "about-parky--ltr"}`} id="why" dir={isRTL ? "rtl" : "ltr"}>
      <img className="about-parky__background" src="/about-garage.webp" alt={copy.imageAlt} loading="lazy" decoding="async" />
      <div className="about-parky__overlay" aria-hidden="true" />
      <div className="about-parky__ambient about-parky__ambient--one" aria-hidden="true" />
      <div className="about-parky__ambient about-parky__ambient--two" aria-hidden="true" />
      <div className="container about-parky__inner">
        <Reveal className="about-parky__copy" variant={isRTL ? "left" : "right"}>
          <span className="about-parky__eyebrow"><i />{copy.eyebrow}<i /></span>
          <h2>{copy.title}<br /><em>{copy.accent}</em></h2>
          <p>{copy.description}</p>
          <div className="about-parky__actions">
            <Link className="btn btn--gold btn--lg" to="/partner">{copy.primary}<span aria-hidden="true">↗</span></Link>
            <Link className="btn btn--glass btn--lg" to="/#features">{copy.secondary}</Link>
          </div>
          <div className="about-parky__proof"><span className="about-parky__proof-dot" />{copy.proof}</div>
        </Reveal>
      </div>
      <span className="about-parky__edge" aria-hidden="true" />
    </section>
  );
}
