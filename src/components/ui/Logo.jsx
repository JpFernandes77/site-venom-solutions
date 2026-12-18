/** Recorta o símbolo V+S da logo original (fundo preto, símbolo centralizado). */
export default function Logo({ size = 36, withName = true }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        role="img"
        aria-label="Venom Solutions"
        className="block shrink-0 rounded-lg ring-1 ring-line"
        style={{
          width: size,
          height: size,
          backgroundColor: '#000',
          backgroundImage: 'url(/logo-venom.jpeg)',
          backgroundSize: '210%',
          backgroundPosition: '50% 41%',
        }}
      />
      {withName && (
        <span className="text-[15px] font-semibold tracking-tight text-white">
          Venom<span className="text-zinc-500"> Solutions</span>
        </span>
      )}
    </span>
  )
}
