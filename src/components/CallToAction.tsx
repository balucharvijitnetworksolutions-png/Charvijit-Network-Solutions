export function CallToAction({ title, text }: { title: string; text: string }) {
  return (
    <section className="cta">
      <div className="wrap cta-row">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="actions">
          <a className="button primary" href="/contact/">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  )
}
