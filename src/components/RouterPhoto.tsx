import routerImg from '../assets/image4.webp'

export function RouterPhoto() {
  return (
    <img
      className="router-photo"
      src={routerImg}
      width="1000"
      height="1000"
      loading="lazy"
      alt="TP-Link load balance broadband router with five network ports"
    />
  )
}
