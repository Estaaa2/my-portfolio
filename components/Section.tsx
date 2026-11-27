type Props = {
  id: string;
  index: string;
  title: string;
  href?: string;
  linkLabel?: string;
  children: React.ReactNode;
};

export default function Section({ id, index, title, href, linkLabel, children }: Props) {
  return (
    <section id={id} className="section">
      <div className="section-head">
        <h2>{index} — {title}</h2>
        {href && <a href={href}>{linkLabel ?? "view all"} →</a>}
      </div>
      {children}
    </section>
  );
}
