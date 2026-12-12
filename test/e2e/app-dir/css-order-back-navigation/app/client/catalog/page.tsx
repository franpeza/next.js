import Link from 'next/link'
import { ClientButton } from '../../../components/client-button'

export default function Page() {
  return (
    <>
      <ClientButton id="catalog">catalog</ClientButton>
      <Link href="/client/home">home</Link>
    </>
  )
}
