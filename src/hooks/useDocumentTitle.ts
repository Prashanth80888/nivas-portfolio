import { useEffect } from 'react'

const BASE = 'Nivaas M — UI/UX & Visual Designer'

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — Nivaas M` : BASE
  }, [title])
}
