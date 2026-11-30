import React, { useEffect, useRef } from 'react'

export default function Dialog({ title, onClose, children, footer }) {
  const panelRef = useRef(null)

  useEffect(() => {
    function onKey(event) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [onClose])

  useEffect(() => {
    const opener = document.activeElement
    const first = panelRef.current && panelRef.current.querySelector('input, select, button')
    if (first) first.focus()
    return () => {
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus()
    }
  }, [])

  function handleBackdropMouseDown(event) {
    if (event.target !== event.currentTarget) return
    // Keep the browser's default mousedown focus change from overriding cleanup.
    event.preventDefault()
    onClose()
  }

  return (
    <div className="dialog-backdrop" onMouseDown={handleBackdropMouseDown}>
      <div className="dialog" role="dialog" aria-modal="true" aria-label={title} ref={panelRef}>
        <div className="dialog__head">
          <h3 className="dialog__title">{title}</h3>
          <button type="button" className="dialog__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="dialog__body">{children}</div>
        {footer && <div className="dialog__foot">{footer}</div>}
      </div>
    </div>
  )
}
