import { useRouter } from 'next/router'

export default function Other() {
  const router = useRouter()
  return (
    <button id="go" onClick={() => router.push('/posts/hello')}>
      other
    </button>
  )
}
