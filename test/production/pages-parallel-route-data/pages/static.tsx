export const getStaticProps = async () => {
  return { props: { value: 'static' } }
}

export default function Static({ value }: { value: string }) {
  return <p id="static-page">{value}</p>
}
