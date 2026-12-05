import { Link } from "react-router-dom";
import { business, navItems, whatsappUrl } from "../data";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <p className="footer-lead">
            Celebration cakes, wedding cakes, cream cakes, loaf and bundt cakes, and finger foods in Accra.
          </p>
        </div>
        <div>
          <p className="footer-label">Visit</p>
          <ul className="footer-links">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-label">Enquire</p>
          <ul className="footer-links">
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                WhatsApp {business.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`tel:${business.phoneTel}`}>Call {business.phoneDisplay}</a>
            </li>
            <li>{business.city}</li>
          </ul>
        </div>
        <div>
          <p className="footer-label">Follow</p>
          <ul className="footer-links">
            <li>
              <a href={business.instagram} target="_blank" rel="noopener noreferrer">
                Instagram {business.instagramHandle}
              </a>
            </li>
            <li>
              <a href={business.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>A website concept by {business.studio}.</p>
        <p>
          Photographs are temporary placeholders from Pexels and Unsplash. They are not pictures of Vixx Cakes products.
        </p>
      </div>
    </footer>
  );
}
