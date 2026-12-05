export default function PageIntro({ eyebrow, title, children }) {
  return (
    <header className="page-intro" data-reveal>
      <div className="wrap">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {children && <div className="lede">{children}</div>}
      </div>
    </header>
  );
}
