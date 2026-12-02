/** A name whose full stop is printed in its own ink, like the dot in watched.earth's logo */
export default function Dotted({ text, dot }: { text: string; dot?: string }) {
  const i = text.indexOf(".")
  if (!dot || i < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, i)}
      <span style={{ color: dot }}>.</span>
      {text.slice(i + 1)}
    </>
  )
}
