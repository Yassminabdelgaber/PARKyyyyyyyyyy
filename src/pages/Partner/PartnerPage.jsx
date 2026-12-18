import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LangContext.jsx";
import Reveal from "../../components/Reveal/Reveal.jsx";
import JoinForm from "../../components/JoinForm/JoinForm.jsx";
import ChatGuide from "../../components/ChatGuide/ChatGuide.jsx";
import { Calendar, Users, Shield, Car } from "../../components/Icons/Icons.jsx";
import "./PartnerPage.css";

const ICONS = [Calendar, Users, Shield, Car];

export default function PartnerPage() {
  const { t, lang, isRTL } = useLang();
  const p = t.partnerPage;

  return (
    <main className="pp" lang={lang} dir={isRTL ? "rtl" : "ltr"}>
      <section className="pp__hero" lang={lang} dir={isRTL ? "rtl" : "ltr"}>
        <img src="/partner-hero-banner.webp" alt="" className="pp__bg" draggable="false" />
        <div className="pp__shade" />
        <div className="container pp__inner">
          <nav className="pp__crumbs" aria-label="breadcrumb">
            <Link to="/">{t.common.home}</Link><span>/</span><span>{p.crumb}</span>
          </nav>
          <div className="pp__hero-layout">
            <div className="pp__copy" lang={lang} dir={isRTL ? "rtl" : "ltr"}>
              <span className="pill pp__badge">{p.badge}</span>
              <h1>{p.title}</h1>
              <p>{p.sub}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pp__steps">
        <div className="container">
          <Reveal as="h2">{p.stepsTitle}</Reveal>
          <ol className="pp__list">
            <li className="pp__line" aria-hidden="true"><i /></li>
            {p.steps.map((s, i) => {
              const Ic = ICONS[i];
              return (
                <Reveal as="li" key={i} delay={i * 160} className="pp__step">
                  <span className="pp__ic"><Ic width={26} height={26} /><em>{i + 1}</em></span>
                  <b>{s.t}</b>
                  <small>{s.s}</small>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      <ChatGuide />
      <JoinForm />
    </main>
  );
}
