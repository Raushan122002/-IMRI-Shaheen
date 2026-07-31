import Reveal from './Reveal'

export default function SectionHeader({ eyebrow, title, accent, desc, align = 'center', number, tone = 'light' }) {
  const centered = align === 'center'
  const dark = tone === 'dark'
  return (
    <Reveal className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      <span className={`eyebrow ${centered ? '' : 'eyebrow--line'} ${dark ? 'text-gold-300' : ''}`}>
        {number && <span className="font-display text-sm tracking-normal text-gold-500">{number}</span>}
        {eyebrow}
      </span>
      <h2 className={`section-title ${dark ? 'text-white' : ''}`}>
        {title}{' '}
        {accent && (
          <em className="serif-accent text-gradient-teal">{accent}</em>
        )}
      </h2>
      {desc && (
        <p className={`mt-5 text-lg leading-relaxed ${centered ? 'mx-auto max-w-xl' : ''} ${dark ? 'text-white/60' : 'text-slate-500'}`}>
          {desc}
        </p>
      )}
    </Reveal>
  )
}
