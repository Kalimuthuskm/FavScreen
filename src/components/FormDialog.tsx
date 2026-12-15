import { useEffect, useRef, useState, type ReactNode } from 'react'

type Props = {
  open: boolean
  title: string
  kind?: string
  onClose: () => void
  children: ReactNode
}

// A rental card that drops onto the counter over a dimmed shop. Native <dialog> keeps focus inside and closes on Esc.
export default function FormDialog({ open, title, kind, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      setClosing(false)
      d.showModal()
    }
    if (!open && d.open) d.close()
  }, [open])

  function requestClose() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return onClose()
    setClosing(true)
    setTimeout(onClose, 220)
  }

  return (
    <dialog
      ref={ref}
      className={`form-dialog ${closing ? 'closing' : ''}`}
      data-kind={kind}
      aria-labelledby="form-dialog-title"
      onCancel={(e) => {
        e.preventDefault()
        requestClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) requestClose()
      }}
    >
      <div className="dialog-card">
        <span className="dialog-band" aria-hidden="true" />
        <div className="dialog-head">
          <h2 id="form-dialog-title">{title}</h2>
          <button className="dialog-close" onClick={requestClose} aria-label="Close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
        {open && children}
      </div>
    </dialog>
  )
}
