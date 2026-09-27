import Link from 'next/link'
import { useRouter } from 'next/router'

export default function Page() {
  const router = useRouter()
  return (
    <>
      <button id="go" onClick={() => router.push('/posts/hello')}>
        go to post
      </button>
      <button id="other" onClick={() => router.push('/other')}>
        go to other
      </button>
      <Link href="/static" id="static">
        static
      </Link>
    </>
  )
}
