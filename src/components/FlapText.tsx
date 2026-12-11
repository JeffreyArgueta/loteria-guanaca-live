export default function FlapText({ text }: { text: string }) {
  let n = 0
  return (
    <span className="flap-line" aria-label={text}>
      {text.split(' ').map((word, w) => (
        <span className="flap-word" aria-hidden="true" key={w}>
          {[...word].map((ch, i) => (
            <span className="flap" style={{ ['--i' as string]: n++ }} key={i}>
              {ch}
            </span>
          ))}
        </span>
      ))}
    </span>
  )
}
