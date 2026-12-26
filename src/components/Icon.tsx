import type { ReactNode } from 'react'
import type { IconName } from '../content'

const paths: Record<IconName, ReactNode> = {
  wifi: (
    <>
      <path d="M2.5 9a14 14 0 0 1 19 0M5.8 12.6a9 9 0 0 1 12.4 0M9 16a4.4 4.4 0 0 1 6 0" />
      <circle cx="12" cy="19.2" r=".9" fill="currentColor" />
    </>
  ),
  cable: <path d="M8 3h8v7h-2v3h-4v-3H8V3ZM10.5 3v3M13.5 3v3M12 13v3a4 4 0 0 1-4 4H4" />,
  shield: <path d="M12 3 4.5 6v5.5c0 4.6 3.1 7.9 7.5 9.5 4.4-1.6 7.5-4.9 7.5-9.5V6L12 3Zm-3.2 9 2.3 2.3 4.2-4.5" />,
  camera: (
    <>
      <path d="m3.5 6.5 14 3.6-1.5 5.8L2 12.3l1.5-5.8ZM17 11.8l4 1-.6 2.3-4-1M8 14v3.5a2 2 0 0 1-2 2H2.5M2.5 17v5" />
      <circle cx="13.2" cy="12" r=".9" fill="currentColor" />
    </>
  ),
  monitor: <path d="M3 4.5h18v12H3v-12ZM8 20.5h8M12 16.5v4" />,
  contract: <path d="M6 3h9l4 4v14H6V3Zm9 0v4h4M9 11h7M9 14.5h7M9 18h3.5" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c5 5.2 5 12.8 0 18M12 3c-5 5.2-5 12.8 0 18" />
    </>
  ),
  modem: <path d="M7 3h10v18H7V3ZM10.5 7h3M10.5 10h3M10.5 13h3M10 17.500h4M4.5 21h15" />,
  router: <path d="M3 13h18v7H3v-7ZM6.5 16.500h.01M10 16.500h.01M14 16.500h4M7 13V4M17 13V4" />,
  devices: <path d="M4 15V5h14v3M2 18.500h11M15 10.500h6.500v10H15v-10ZM17.7 18h1.1" />,
  home: <path d="M3 11.500 12 4l9 7.500M5.500 9.500V20h13V9.500M10 20v-6h4v6" />,
  shop: <path d="M4 10v10h16V10M3 9l2-5h14l2 5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0ZM9.500 20v-5h5v5" />,
  office: <path d="M5 21V3h9v18M14 9h5v12M3 21h18M8 7h3M8 11h3M8 15h3M16.500 13h.01M16.500 17h.01" />,
  phone: <path d="M5 3.500h4l1.700 4.500-2.200 1.600a12 12 0 0 0 5.900 5.900l1.600-2.200 4.500 1.700v4a1.500 1.500 0 0 1-1.600 1.500A16.500 16.500 0 0 1 3.500 5.100 1.500 1.500 0 0 1 5 3.500Z" />,
  person: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.500 20.500a7.500 7.500 0 0 1 15 0" />
    </>
  ),
  mail: <path d="M3 5.500h18v13H3v-13Zm0 1 9 7 9-7" />,
  pin: (
    <>
      <path d="M12 21.500c4.700-4.900 7-8.500 7-11.500a7 7 0 0 0-14 0c0 3 2.300 6.600 7 11.500Z" />
      <circle cx="12" cy="10" r="2.500" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.500 2" />
    </>
  ),
}

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
