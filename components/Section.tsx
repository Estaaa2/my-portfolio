type Props = {
  id: string;
  index: string;
  title: string;
  href?: string;
  linkLabel?: string;
  headerAction?: React.ReactNode;
  children: React.ReactNode;
};

export default function Section({ id, index, title, href, linkLabel, headerAction, children }: Props) {
  return (
    <section id={id} className="content-section">
      <div className="section-head">
        <h2>{index} — {title}</h2>
        {headerAction ?? (href && <a href={href}>{linkLabel ?? "view all"} →</a>)}
      </div>
      {children}
    </section>
  );
}
