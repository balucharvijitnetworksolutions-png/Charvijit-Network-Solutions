import { CallToAction } from '../components/CallToAction'
import { Icon } from '../components/Icon'
import { PageHeader } from '../components/PageHeader'
import { RouterPhoto } from '../components/RouterPhoto'
import { networkSteps, quickChecks, wiredOrWireless } from '../content'

export function HowItWorks() {
  return (
    <>
      <PageHeader
        title="How your network works"
        lead="Follow the connection from your internet provider to the devices you use every day."
      />
      <section className="band network">
        <div className="wrap">
          <h2>The path to your devices</h2>
          <ol className="path">
            {networkSteps.map((step) => (
              <li key={step.title}>
                {step.zone && <span className="zone">{step.zone}</span>}
                <span className="node">
                  <Icon name={step.icon} />
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="note">
            Some of these functions may be combined in a single device.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Ethernet cable or Wi-Fi?</h2>
          <table className="compare">
            <thead>
              <tr>
                <td></td>
                <th scope="col">
                  <Icon name="cable" />
                  Ethernet cable
                </th>
                <th scope="col">
                  <Icon name="wifi" />
                  Wi-Fi
                </th>
              </tr>
            </thead>
            <tbody>
              {wiredOrWireless.map((row) => (
                <tr key={row.topic}>
                  <th scope="row">{row.topic}</th>
                  <td>{row.wired}</td>
                  <td>{row.wireless}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="band services">
        <div className="wrap split feature reverse">
          <div>
            <h2>Using two internet lines</h2>
            <p>
              A load-balancing router connects to more than one internet line and
              shares your traffic between them. Many can also keep you online
              through the second line if the first one fails.
            </p>
            <p>
              <a className="more" href="/services/#routers">
                Router and load balancer setup
              </a>
            </p>
          </div>
          <RouterPhoto />
        </div>
      </section>

      <section className="band checks">
        <div className="wrap">
          <h2>Internet not working?</h2>
          <p className="section-intro">Try these checks in order before you call.</p>
          <ol>
            {quickChecks.map((check) => (
              <li key={check.title}>
                <h3>{check.title}</h3>
                <p>{check.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CallToAction
        title="Still not connected?"
        text="Tell us what you have tried and we will take it from there."
      />
    </>
  )
}
