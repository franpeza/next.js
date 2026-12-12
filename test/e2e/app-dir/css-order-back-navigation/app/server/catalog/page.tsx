import Link from 'next/link'
import button from '../../../components/button.module.css'

export default function Page() {
  return (
    <>
      <p id="catalog" className={button.primary}>
        catalog
      </p>
      <Link href="/server/home">home</Link>
    </>
  )
}
