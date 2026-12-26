import { CallToAction } from '../components/CallToAction'
import { Icon } from '../components/Icon'
import { PageHeader } from '../components/PageHeader'
import { faqGroups } from '../content'

export function Faqs() {
  return (
    <>
      <PageHeader
        title="Frequently asked questions"
        lead="Short answers about networks, security, cameras and maintenance contracts."
      />
      <div className="service-band">
        <div className="wrap band service-layout">
          <nav className="service-index" aria-labelledby="faq-topics">
            <h2 id="faq-topics">Topics</h2>
            <ul>
              {faqGroups.map((group) => (
                <li key={group.id}>
                  <a href={`#${group.id}`}>{group.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="faq-groups">
            {faqGroups.map((group, index) => (
              <section key={group.id} id={group.id}>
                <h2>
                  <Icon name={group.icon} />
                  {group.title}
                </h2>
                <div className="accordion">
                  {group.items.map((faq, item) => (
                    // The shared name lets the browser keep one answer open at a time.
                    <details
                      key={faq.question}
                      name="faq"
                      open={index === 0 && item === 0}
                    >
                      <summary>{faq.question}</summary>
                      <p>{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
      <CallToAction
        title="Have another question?"
        text="Call us or send your question with the contact form."
      />
    </>
  )
}
