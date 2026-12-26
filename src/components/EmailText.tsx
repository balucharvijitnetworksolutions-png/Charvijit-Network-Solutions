import { business } from '../content'

const [mailbox, domain] = business.email.split('@')

// On a narrow phone the address wraps before the @.
export function EmailText() {
  return (
    <>
      {mailbox}
      <wbr />@{domain}
    </>
  )
}
