import { reasons } from '../content'

export function WhyUs() {
  return (
    <section className="band why">
      <div className="wrap split">
        <div>
          <h2>Why choose us</h2>
          <p className="promise">
            Customer first: we are not satisfied until you are.
          </p>
        </div>
        <ul>
          {reasons.map((reason) => (
            <li key={reason.title}>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
