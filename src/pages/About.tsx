import cabinetImg from '../assets/image2.webp'
import { CallToAction } from '../components/CallToAction'
import { Icon } from '../components/Icon'
import { PageHeader } from '../components/PageHeader'
import { business, careAreas, customers, mapUrl, services } from '../content'

export function About() {
  return (
    <>
      <PageHeader
        title="About us"
        lead="A networking and IT support company based in Madhapur, Hyderabad."
      />
      <section className="band">
        <div className="wrap">
          <div className="split about">
            <div>
              <h2>One team for your whole setup</h2>
              <p className="about-lead">
                {business.name} handles everything from structured cabling and
                Wi-Fi to routers, firewalls, CC cameras and system support.
              </p>
              <p>
                These parts depend on each other. Cameras need cabling, Wi-Fi
                needs a well-configured router, and everything needs protection
                from the internet. Planning them together helps avoid gaps.
              </p>
              <p>
                For small and medium companies, we also offer Annual Maintenance
                Contracts (AMC), so you have one team to call when something needs
                attention.
              </p>
            </div>
            <img
              src={cabinetImg}
              width="1079"
              height="1026"
              alt="Lockable network cabinet with bundled blue and orange patch cables"
            />
          </div>
          <dl className="about-facts">
            <div>
              <Icon name="pin" />
              <dt>Our office</dt>
              <dd>
                <a href={mapUrl} target="_blank" rel="noreferrer">
                  {business.address.join(', ')}
                </a>
              </dd>
            </div>
            <div>
              <Icon name="person" />
              <dt>Contact person</dt>
              <dd>
                {business.contactPerson}
                {business.contactDesignation && `, ${business.contactDesignation}`}
              </dd>
            </div>
            <div>
              <Icon name="phone" />
              <dt>Phone</dt>
              <dd>
                <a href={business.phoneHref}>{business.phone}</a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="band service-band">
        <div className="wrap">
          <h2>What we take care of</h2>
          <p className="section-intro">
            Three parts of one setup, looked after by the same team.
          </p>
          <div className="care">
            {careAreas.map((area) => (
              <div key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
                <ul>
                  {services
                    .filter((service) => area.serviceIds.includes(service.id))
                    .map((service) => (
                      <li key={service.id}>
                        <a href={`/services/#${service.id}`}>
                          <Icon name={service.icon} />
                          {service.title}
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap split helped">
          <div>
            <h2>Who we can help</h2>
            <p className="section-intro">
              Every place uses its network differently, so the setup should match
              how you use it.
            </p>
          </div>
          <ul>
            {customers.map((customer) => (
              <li key={customer.title}>
                <Icon name={customer.icon} />
                <div>
                  <h3>{customer.title}</h3>
                  <p>{customer.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CallToAction
        title="Talk to us about your setup"
        text={`Call ${business.contactPerson} or send a request for a site visit.`}
      />
    </>
  )
}
