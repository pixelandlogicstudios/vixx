import { Link } from "react-router-dom";
import { categories, gallery, whatsappUrl } from "../data";
import { usePageTitle } from "../usePageTitle";
import Photo from "../components/Photo";
import Gallery from "../components/Gallery";

const reasons = [
  {
    index: "01",
    title: "A clear range",
    text: "Wedding cakes, celebration cakes, cream cakes, loaf and bundt cakes, and finger foods. You can see the kinds of order before you write.",
  },
  {
    index: "02",
    title: "Made to your brief",
    text: "Tell Vixx Cakes the occasion, the date, the size, the flavour, and the design you have in mind. Pricing is given when you enquire.",
  },
  {
    index: "03",
    title: "A direct reply",
    text: "The details go to WhatsApp, where the conversation continues. A message is a request. It is not a confirmed order.",
  },
];

export default function Home() {
  usePageTitle("Vixx Cakes · Celebration cakes in Accra");

  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <p className="eyebrow">Cake and catering · Accra</p>
          <h1 id="hero-heading">
            Cakes for <em>the gathering.</em>
          </h1>
          <p className="lede">
            Vixx Cakes makes celebration cakes, wedding cakes, cream cakes, loaf and bundt cakes, and finger foods. Look through the collection, then send an enquiry on WhatsApp.
          </p>
          <div className="hero-actions">
            <a
              className="btn btn-solid"
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Order on WhatsApp
            </a>
            <Link className="btn btn-line" to="/collection">
              Explore our cakes
            </Link>
          </div>
        </div>
        <div className="hero-media">
          <Photo
            image={categories[0].products[0].image}
            priority
            sizes="(max-width: 980px) 100vw, 48vw"
          />
        </div>
      </section>

      <section className="statement" data-reveal aria-label="Introduction">
        <div className="wrap">
          <p>
            From a wedding tier to a loaf for the table — tell Vixx Cakes what the day calls for.
          </p>
        </div>
      </section>

      <section className="range" aria-labelledby="range-heading">
        <div className="wrap section-intro" data-reveal>
          <p className="eyebrow">The collection</p>
          <h2 id="range-heading">Five things Vixx Cakes makes</h2>
        </div>
        <div className="feature-list">
          {categories.map((category, index) => (
            <article
              key={category.id}
              className={index % 2 === 1 ? "feature reverse" : "feature"}
              data-reveal
            >
              <div className="feature-media zoom">
                <Photo
                  image={category.feature}
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
              </div>
              <div className="feature-copy">
                <p className="feature-index">{category.index}</p>
                <h3>{category.name}</h3>
                <p>{category.summary}</p>
                <Link className="text-link" to={`/collection#${category.id}`}>
                  See {category.name.toLowerCase()}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="gallery-section" aria-labelledby="gallery-heading">
        <div className="wrap-wide">
          <header className="section-intro" data-reveal>
            <p className="eyebrow">Photography</p>
            <h2 id="gallery-heading">A sense of the work</h2>
            <p className="lede">
              These photographs are stand-ins for this concept. They are not Vixx Cakes’ own cakes. The finished site would use the business’s photography.
            </p>
          </header>
          <Gallery images={gallery} />
        </div>
      </section>

      <section className="why" aria-labelledby="why-heading">
        <div className="wrap">
          <header className="section-intro" data-reveal>
            <p className="eyebrow">Why enquire here</p>
            <h2 id="why-heading">A calmer way to ask</h2>
          </header>
          <div className="reasons">
            {reasons.map((reason, index) => (
              <article
                key={reason.index}
                className="reason"
                data-reveal
                style={{ "--reveal-delay": `${index * 90}ms` }}
              >
                <p className="feature-index">{reason.index}</p>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band" data-reveal aria-labelledby="band-heading">
        <div className="wrap band-inner">
          <div>
            <p className="eyebrow eyebrow-light">Custom orders</p>
            <h2 id="band-heading">Describe the cake. The conversation starts on WhatsApp.</h2>
            <p>
              Share the occasion, a preferred date, the size, the flavour, and the design. You review the message before it is sent. Nothing is confirmed until Vixx Cakes replies.
            </p>
          </div>
          <div className="band-actions">
            <Link className="btn btn-light" to="/custom-orders">
              Start a custom enquiry
            </Link>
            <a
              className="text-link text-link-light"
              href={whatsappUrl(
                "Hello Vixx Cakes, I would like to enquire about a custom cake.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Or message WhatsApp directly
            </a>
          </div>
        </div>
      </section>

      <section className="social" data-reveal aria-labelledby="social-heading">
        <div className="wrap">
          <header className="section-intro">
            <p className="eyebrow">Social</p>
            <h2 id="social-heading">See what has been shared recently</h2>
            <p className="lede">
              New designs are posted on Instagram and Facebook. This page does not copy that feed, so the links open the business’s own accounts.
            </p>
          </header>
          <ul className="social-list">
            <li>
              <a href="https://www.instagram.com/vixxcakes/" target="_blank" rel="noopener noreferrer">
                <span>Instagram</span>
                <span className="social-handle">@vixxcakes</span>
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/vixxcakes" target="_blank" rel="noopener noreferrer">
                <span>Facebook</span>
                <span className="social-handle">/vixxcakes</span>
              </a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
