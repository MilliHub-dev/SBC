/* FAQ block from sabiride/src/components/home/Sections.jsx (Sabi Ride design). */

export function Faq({ items, title, id = 'faq', white = false }) {
  return (
    <section className={`faq${white ? ' faq-white' : ''}`} id={id}>
      <div className="wrap fqgrid">
        <h2 className="h2">{title}</h2>
        <div className="fqlist">
          {items.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
          <p className="faq-more">
            Still have a question?{' '}
            <a href="https://discord.gg/ZvpTZXBC" target="_blank" rel="noopener noreferrer">Ask in the community</a>
          </p>
        </div>
      </div>
    </section>
  );
}
