import { useEffect, useRef, useState } from "react";
import Photo from "./Photo";

export default function Gallery({ images }) {
  const dialogRef = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !active) return undefined;
    if (!dialog.open) dialog.showModal();
    dialog.querySelector(".lightbox-close")?.focus();
    return undefined;
  }, [active]);

  return (
    <>
      <ul className="gallery" data-reveal>
        {images.map((image) => (
          <li key={image.name} className={image.className}>
            <button
              type="button"
              className="zoom"
              onClick={() => setActive(image)}
              aria-label={`Enlarge photograph: ${image.alt}`}
            >
              <Photo image={image} decorative sizes="(max-width: 900px) 100vw, 40vw" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialogRef}
        className="lightbox"
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {active && (
          <figure className="lightbox-figure">
            <Photo image={active} alt={active.alt} sizes="90vw" />
            <figcaption>
              {active.alt}. Placeholder photograph, not a Vixx Cakes product.
            </figcaption>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => dialogRef.current?.close()}
            >
              Close
            </button>
          </figure>
        )}
      </dialog>
    </>
  );
}
