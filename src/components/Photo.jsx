export default function Photo({
  image,
  alt,
  priority = false,
  sizes = "100vw",
  decorative = false,
}) {
  const description = decorative ? "" : alt ?? image.alt;
  const largeW = image.largeW || 1400;
  const base = import.meta.env.BASE_URL;
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${base}images/${image.name}-sm.webp 800w, ${base}images/${image.name}.webp ${largeW}w`}
        sizes={sizes}
      />
      <img
        src={`${base}images/${image.name}.jpg`}
        srcSet={`${base}images/${image.name}-sm.jpg 800w, ${base}images/${image.name}.jpg ${largeW}w`}
        sizes={sizes}
        alt={description}
        style={{ objectPosition: image.position || "center" }}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
      />
    </picture>
  );
}
