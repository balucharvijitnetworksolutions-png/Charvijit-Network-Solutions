import logo from '../assets/logo.png'
import { business, mapUrl, navLinks, services } from '../content'

export function Footer() {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <img src={logo} alt="" width="76" height="76" />
          <strong>{business.name}</strong>
          <p>{business.description}</p>
        </div>
        <nav aria-labelledby="footer-pages">
          <h2 id="footer-pages">Pages</h2>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-services">
          <h2 id="footer-services">Services</h2>
          <ul>
            {services.map((service) => (
              <li key={service.id}>
                <a href={`/services/#${service.id}`}>{service.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer-contact">
          <h2>Contact</h2>
          <a href={business.phoneHref}>{business.phone}</a>
          <a href={`mailto:${business.email}`}>{business.email}</a>
          <address>
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              title="Open in Google Maps"
            >
              {business.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </a>
          </address>
          {business.hours && <p>{business.hours}</p>}
        </div>
      </div>
      <div className="wrap copyright">
        © {new Date().getFullYear()} {business.name}
      </div>
    </footer>
  )
}
