import { business, whatsappUrl } from "../data";
import { usePageTitle } from "../usePageTitle";
import PageIntro from "../components/PageIntro";
import { WhatsAppIcon } from "../components/Icons";

export default function Contact() {
  usePageTitle("Contact · Vixx Cakes");

  return (
    <>
      <PageIntro eyebrow="Contact" title="Start with a message.">
        <p>
          Enquiries are handled on WhatsApp. Use the number below to ask about a cake, a date, or a gathering.
        </p>
      </PageIntro>

      <section className="wrap contact-layout" data-reveal>
        <div>
          <a className="contact-number" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            <span className="sr-only">WhatsApp </span>
            {business.phoneDisplay}
          </a>
          <div className="hero-actions">
            <a className="btn btn-solid" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Order on WhatsApp
            </a>
            <a className="btn btn-line" href={`tel:${business.phoneTel}`}>
              Call
            </a>
          </div>
        </div>

        <dl className="contact-list">
          <div>
            <dt>WhatsApp</dt>
            <dd>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                {business.phoneDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt>Instagram</dt>
            <dd>
              <a href={business.instagram} target="_blank" rel="noopener noreferrer">
                {business.instagramHandle}
              </a>
            </dd>
          </div>
          <div>
            <dt>Facebook</dt>
            <dd>
              <a href={business.facebook} target="_blank" rel="noopener noreferrer">
                {business.facebookLabel}
              </a>
            </dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{business.city}</dd>
          </div>
        </dl>
      </section>

      <section className="wrap story-note">
        <h2>Pickup, delivery, and hours</h2>
        <p>
          A street address and opening hours are not published on this concept. Ask about pickup, delivery, and timing in the WhatsApp conversation, and add those details here once Vixx Cakes confirms them.
        </p>
      </section>
    </>
  );
}
