import { ContactForm } from '../components/ContactForm'
import { Icon } from '../components/Icon'
import { PageHeader } from '../components/PageHeader'
import { beforeYouCall, business, mapEmbedUrl } from '../content'

const [mailbox, domain] = business.email.split('@')

export function Contact() {
  return (
    <>
      <PageHeader
        title="Let's Get You Connected"
        lead="Call, email or request a site visit for your home, shop or office."
      />
      <section className="band contact">
        <div className="wrap split">
          <div className="contact-details">
            <h2>Contact details</h2>
            <dl>
              <div>
                <dt>
                  <Icon name="phone" />
                  Phone
                </dt>
                <dd>
                  <a className="big-phone" href={business.phoneHref}>
                    {business.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt>
                  <Icon name="person" />
                  Contact person
                </dt>
                <dd>
                  {business.contactPerson}
                  {business.contactDesignation && `, ${business.contactDesignation}`}
                </dd>
              </div>
              <div>
                <dt>
                  <Icon name="mail" />
                  Email
                </dt>
                <dd>
                  <a href={`mailto:${business.email}`}>
                    {/* On a narrow phone the address wraps before the @. */}
                    {mailbox}
                    <wbr />@{domain}
                  </a>
                </dd>
              </div>
              {business.hours && (
                <div>
                  <dt>
                    <Icon name="clock" />
                    Hours
                  </dt>
                  <dd>{business.hours}</dd>
                </div>
              )}
            </dl>
            <iframe
              className="map"
              src={mapEmbedUrl}
              title={`Map showing ${business.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <ContactForm />
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>Helpful to have ready</h2>
          <p className="section-intro">
            These details help us understand what you need.
          </p>
          <ul className="ready">
            {beforeYouCall.map((item) => (
              <li key={item.text}>
                <Icon name={item.icon} />
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
