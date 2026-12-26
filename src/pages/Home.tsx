import racksImg from '../assets/image3.webp'
import { CablingFigure } from '../components/CablingFigure'
import { CallToAction } from '../components/CallToAction'
import { Icon } from '../components/Icon'
import { ServiceTip } from '../components/ServiceTip'
import { WhyUs } from '../components/WhyUs'
import { business, services, tidyBenefits, workSteps } from '../content'

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <h1>Reliable Networks for Homes and Growing Businesses</h1>
            <p className="lead">
              {business.name} sets up, secures and supports LAN, WAN and{' '}
              <span className="nowrap">Wi-Fi</span> networks, CCTV cameras and
              computer systems in Hyderabad.
            </p>
            <div className="actions">
              <a className="button primary" href="/contact/">
                Get in Touch
              </a>
            </div>
          </div>
          <img
            className="hero-photo"
            src={racksImg}
            width="650"
            height="867"
            fetchPriority="high"
            alt="Two open network racks fitted with patch panels and colour-coded cabling"
          />
          <ul className="hero-services" aria-label="Our services">
            {services.map((service) => (
              <li key={service.id}>
                <a href={`/services/#${service.id}`}>
                  <Icon name={service.icon} />
                  {service.shortTitle}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap split feature tidy">
          <div>
            <h2>From tangled to tidy</h2>
            <p>
              Loose, tangled cables make every fault harder to find and every
              change slower. We replace them with structured cabling that is neat,
              organised and tested.
            </p>
            <ul className="ticks">
              {tidyBenefits.map((benefit) => (
                <li key={benefit.title}>
                  <strong>{benefit.title}</strong>
                  {benefit.text}
                </li>
              ))}
            </ul>
            <p>
              We also look after everything the cables connect: Wi-Fi, routers,
              firewalls, CC cameras and computers. That gives you one team to call
              for the whole setup.
            </p>
          </div>
          <CablingFigure />
        </div>
      </section>

      <section className="band service-band">
        <div className="wrap">
          <h2>Our services</h2>
          <p className="section-intro">
            Set up, secured and supported for homes, shops and small and medium
            companies.
          </p>
          <ul className="service-cards">
            {services.map((service) => (
              <li key={service.id}>
                <Icon name={service.icon} />
                <h3>
                  <a href={`/services/#${service.id}`}>{service.title}</a>
                </h3>
                <p>{service.text}</p>
                <ServiceTip service={service} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>How we work</h2>
          <p className="section-intro">
            From your first call to support after the installation.
          </p>
          <ol className="work-steps">
            {workSteps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WhyUs />
      <CallToAction
        title="Let's Get You Connected"
        text="Tell us about your home, shop or office and the service you need."
      />
    </>
  )
}
