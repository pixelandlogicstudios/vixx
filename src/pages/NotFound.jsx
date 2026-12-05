import { Link } from "react-router-dom";
import { usePageTitle } from "../usePageTitle";
import PageIntro from "../components/PageIntro";

export default function NotFound() {
  usePageTitle("Page not found · Vixx Cakes");
  return (
    <PageIntro eyebrow="404" title="This page is not on the site.">
      <p>The collection, custom orders, and contact details are still available.</p>
      <p className="about-cta">
        <Link className="btn btn-solid" to="/">
          Back to home
        </Link>
      </p>
    </PageIntro>
  );
}
