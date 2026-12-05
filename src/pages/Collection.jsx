import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { categories } from "../data";
import { usePageTitle } from "../usePageTitle";
import PageIntro from "../components/PageIntro";
import ProductCard from "../components/ProductCard";

export default function Collection() {
  usePageTitle("Collection · Vixx Cakes");
  const [active, setActive] = useState(categories[0].id);

  useEffect(() => {
    const sections = categories
      .map((category) => document.getElementById(category.id))
      .filter(Boolean);
    if (sections.length === 0) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.15, 0.4] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <PageIntro eyebrow="Our collection" title="What you can enquire about">
        <p>
          These are styles, not a fixed menu. Where a price is not published, the card says “Enquire for pricing”. Photographs are placeholders for this concept and are not Vixx Cakes’ catalogue.
        </p>
      </PageIntro>

      <nav className="subnav" aria-label="Cake categories">
        <div className="wrap">
          <ul className="subnav-list">
            {categories.map((category) => (
              <li key={category.id}>
                <a
                  href={`#${category.id}`}
                  aria-current={active === category.id ? "location" : undefined}
                >
                  {category.nav}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {categories.map((category) => (
        <section
          key={category.id}
          id={category.id}
          className="category-block"
          data-reveal
          aria-labelledby={`${category.id}-title`}
        >
          <div className="wrap">
            <header className="category-head">
              <p className="feature-index">{category.index}</p>
              <div>
                <h2 id={`${category.id}-title`}>{category.name}</h2>
                <p>{category.summary}</p>
              </div>
            </header>
            <div className="products">
              {category.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="band band-compact" data-reveal aria-labelledby="collection-cta">
        <div className="wrap band-inner">
          <div>
            <h2 id="collection-cta">Something else in mind?</h2>
            <p>Describe it in your own words. The form prepares a WhatsApp message. It does not confirm an order.</p>
          </div>
          <div className="band-actions">
            <Link className="btn btn-light" to="/custom-orders">
              Start a custom enquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
