import Link from 'next/link'
import button from '../../../components/button.module.css'
import banner from '../../../components/banner.module.css'

export default function Page() {
  return (
    <>
      <p id="home" className={`${button.primary} ${banner.override}`}>
        home
      </p>
      <Link href="/server/catalog">catalog</Link>
    </>
  )
}
