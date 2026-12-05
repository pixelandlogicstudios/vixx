import { Link } from "react-router-dom";
import { productEnquiry, whatsappUrl } from "../data";
import Photo from "./Photo";

export default function ProductCard({ product }) {
  const enquire = `/custom-orders?interest=${encodeURIComponent(product.id)}`;
  return (
    <article className="product">
      <Link to={enquire} className="product-link">
        <span className="product-media zoom">
          <Photo
            image={product.image}
            decorative
            sizes="(max-width: 700px) 100vw, (max-width: 1040px) 50vw, 33vw"
          />
        </span>
        <h3>{product.name}</h3>
      </Link>
      <p>{product.description}</p>
      <p className="price">Enquire for pricing</p>
      <a
        className="text-link"
        href={whatsappUrl(productEnquiry(product.name))}
        target="_blank"
        rel="noopener noreferrer"
      >
        Enquire on WhatsApp
      </a>
    </article>
  );
}
