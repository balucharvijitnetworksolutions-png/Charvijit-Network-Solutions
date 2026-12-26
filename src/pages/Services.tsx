import type { ReactNode } from 'react'
import { CablingFigure } from '../components/CablingFigure'
import { CallToAction } from '../components/CallToAction'
import { Icon } from '../components/Icon'
import { PageHeader } from '../components/PageHeader'
import { RouterPhoto } from '../components/RouterPhoto'
import { services } from '../content'

const pictures: Record<string, ReactNode> = {
  cabling: <CablingFigure />,
  routers: <RouterPhoto />,
}

export function Services() {
  return (
    <>
      <PageHeader
        title="Our services"
        lead="Networks, security, cameras and support for homes and for small and medium companies."
      />
      <div className="service-band">
        <div className="wrap band service-layout">
          <nav className="service-index" aria-labelledby="service-index">
            <h2 id="service-index">All services</h2>
            <ul>
              {services.map((service) => (
                <li key={service.id}>
                  <a href={`#${service.id}`}>{service.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="service-details">
            {services.map((service) => (
              <section key={service.id} id={service.id}>
                <div className="service-intro">
                  <Icon name={service.icon} />
                  <div>
                    <h2>{service.title}</h2>
                    <p>{service.text}</p>
                  </div>
                </div>
                {pictures[service.id]}
                <div className="service-facts">
                  <div>
                    <h3>Useful when</h3>
                    <ul className="ticks">
                      {service.usefulWhen.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3>Good to know</h3>
                    <p>{service.goodToKnow}</p>
                  </div>
                </div>
                <a
                  className="button secondary"
                  href={`/contact/?service=${service.id}`}
                  aria-label={`Ask about this service: ${service.title}`}
                >
                  Ask about this service
                </a>
              </section>
            ))}
          </div>
        </div>
      </div>
      <CallToAction
        title="Not sure which service you need?"
        text="Describe the problem and we can talk through the options."
      />
    </>
  )
}
