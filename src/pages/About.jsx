import { Link } from "react-router-dom";
import { business, whatsappUrl } from "../data";
import { usePageTitle } from "../usePageTitle";
import PageIntro from "../components/PageIntro";

const offerings = [
  "Wedding cakes",
  "Celebration cakes",
  "Cream cakes",
  "Loaf and bundt cakes",
  "Finger foods",
];

const steps = [
  {
    index: "01",
    title: "Look through the collection",
    text: "Or come with a design of your own. The categories are a guide, not a closed menu.",
  },
  {
    index: "02",
    title: "Send the details",
    text: "Occasion, date, size, flavour, and a short description. A reference image can be attached in the WhatsApp chat.",
  },
  {
    index: "03",
    title: "Continue on WhatsApp",
    text: "Vixx Cakes replies to talk through availability and price. An enquiry is not a confirmed order.",
  },
];

export default function About() {
  usePageTitle("About · Vixx Cakes");

  return (
    <>
      <PageIntro eyebrow="About" title="A cake business in Accra.">
        <p>
          Vixx Cakes prepares celebration cakes, wedding cakes, cream cakes, loaf and bundt cakes, and finger foods. Customers often find the business on social media, then continue on WhatsApp.
        </p>
      </PageIntro>

      <section className="wrap about-grid" data-reveal>
        <div className="prose">
          <p>
            This site is a place to look through that range and send a clearer enquiry. Pickup, delivery, timing, and price are agreed in the conversation, not assumed from the page.
          </p>
          <p>
            {business.name} is based in {business.city}. For a current reply, message{" "}
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              {business.phoneDisplay} on WhatsApp
            </a>
            .
          </p>
        </div>
        <div>
          <p className="footer-label about-label">What is offered</p>
          <ul className="offer-list">
            {offerings.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="why why-plain" data-reveal aria-labelledby="order-heading">
        <div className="wrap">
          <header className="section-intro">
            <p className="eyebrow">How an enquiry works</p>
            <h2 id="order-heading">Three quiet steps</h2>
          </header>
          <div className="reasons">
            {steps.map((step) => (
              <article key={step.index} className="reason">
                <p className="feature-index">{step.index}</p>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <p className="about-cta">
            <Link className="btn btn-solid" to="/custom-orders">
              Start a custom enquiry
            </Link>
          </p>
        </div>
      </section>

      <section className="wrap story-note" aria-labelledby="story-heading">
        <p className="eyebrow">To be completed by Vixx Cakes</p>
        <h2 id="story-heading">The story, in your own words</h2>
        <p>
          This concept does not invent a founder, a founding year, or a list of credentials. Replace this note with the business’s own account when you are ready to share it.
        </p>
      </section>
    </>
  );
}
