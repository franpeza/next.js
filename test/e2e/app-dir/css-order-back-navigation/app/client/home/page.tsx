import Link from 'next/link'
import { ClientBanner } from '../../../components/client-banner'

export default function Page() {
  return (
    <>
      <ClientBanner />
      <Link href="/client/catalog">catalog</Link>
    </>
  )
}
