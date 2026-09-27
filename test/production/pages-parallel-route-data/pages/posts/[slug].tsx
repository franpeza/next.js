import type { GetServerSideProps } from 'next'

let renders = 0

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  renders++
  return { props: { slug: params?.slug, renders } }
}

export default function Post({
  slug,
  renders,
}: {
  slug: string
  renders: number
}) {
  return (
    <>
      <p id="post">post {slug}</p>
      <p id="renders">{renders}</p>
    </>
  )
}
