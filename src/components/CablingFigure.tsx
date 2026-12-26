import cablingImg from '../assets/image1.webp'

export function CablingFigure() {
  return (
    <figure className="cabling">
      <img
        src={cablingImg}
        width="1079"
        height="600"
        loading="lazy"
        alt="Two network racks side by side: tangled cables on the left, neatly routed cables on the right"
      />
      <figcaption>
        <span>Unmanaged cabling</span>
        <span>Structured cabling</span>
      </figcaption>
    </figure>
  )
}
