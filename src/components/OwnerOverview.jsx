import { useState } from "react";
import { useLang } from "../i18n/LangContext.jsx";
import Reveal from "./Reveal/Reveal.jsx";
import OwnerDashboardPreview from "./OwnerDashboardPreview.jsx";
import "./OwnerOverview.css";

export default function OwnerOverview() {
  const { t, isRTL } = useLang();
  const o = t.ownerOverview;
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      <section className="owner-intro" id="features" dir={isRTL ? "rtl" : "ltr"}>
        <div className="owner-intro__ambient" aria-hidden="true" />
        <div className="container owner-intro__container">
          <Reveal className="owner-intro__heading">
            <span className="owner-kicker">{o.eyebrow}</span>
            <h2>{o.title} <em>{o.accent}</em></h2>
            <p>{o.description}</p>
          </Reveal>
          <div className="owner-cards">
            {o.cards.map((card, i) => (
              <Reveal as="article" className="owner-card" key={card.title} delay={i * 100}>
                <span className="owner-card__number">0{i + 1}</span>
                <span className="owner-card__shine" aria-hidden="true" />
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <span className="owner-card__bottom-line" aria-hidden="true" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <OwnerDashboardPreview />

      <section className="owner-steps" id="how" dir={isRTL ? "rtl" : "ltr"}>
        <div className="owner-steps__photo" aria-hidden="true" />
        <div className="owner-steps__veil" aria-hidden="true" />
        <div className="container owner-steps__inner">
          <Reveal className="owner-steps__heading" variant={isRTL ? "left" : "right"}>
            <span className="owner-kicker">{o.stepsEyebrow}</span>
            <h2>{o.stepsTitle}</h2>
            <p>{o.stepsDescription}</p>
            <div className="owner-steps__progress" aria-label={`${activeStep + 1} / ${o.steps.length}`}>
              <span style={{ width: `${((activeStep + 1) / o.steps.length) * 100}%` }} />
            </div>
            <small className="owner-steps__progress-label">{String(activeStep + 1).padStart(2, "0")} / {String(o.steps.length).padStart(2, "0")}</small>
          </Reveal>

          <div className="owner-steps__list" role="list">
            {o.steps.map((step, i) => (
              <Reveal as="div" key={step.title} delay={i * 100}>
                <button
                  type="button"
                  className={`owner-step-card${activeStep === i ? " is-active" : ""}`}
                  onClick={() => setActiveStep(i)}
                  aria-pressed={activeStep === i}
                >
                  <span className="owner-step-card__number">0{i + 1}</span>
                  <span className="owner-step-card__copy"><strong>{step.title}</strong><small>{step.text}</small></span>
                  <span className="owner-step-card__arrow" aria-hidden="true">{isRTL ? "←" : "→"}</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="owner-steps__light-trail" aria-hidden="true" />
      </section>
    </>
  );
}
