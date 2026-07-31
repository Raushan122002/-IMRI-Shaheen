export default function Ornament({ tone = 'dark' }) {
  const line = tone === 'dark' ? 'bg-gold-600' : 'bg-gold-300'
  return (
    <div className="flex items-center justify-center gap-3" aria-hidden>
      <span className={`h-px w-14 ${line} opacity-40`} />
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" className="shrink-0">
        <path
          d="M13 1c1.8 4.6 4.6 7.4 9.2 9.2 1.1.4 1.1 1.8 0 2.2C17.6 14.2 14.8 17 13 21.6c-.4-1.1-1-2-1.8-2.9L13 1Z"
          fill="currentColor"
          className="text-gold-600"
        />
        <path
          d="M13 4.4c1.3 3.3 3.3 5.3 6.6 6.6-.4-.2-.7-.5-1-.8-2-2-4-3-6-3s-4 1-6 3c-.3.3-.6.6-1 .8C9.7 9.7 11.7 7.7 13 4.4Z"
          fill="currentColor"
          className="text-gold-400"
        />
      </svg>
      <span className={`h-px w-14 ${line} opacity-40`} />
    </div>
  )
}
