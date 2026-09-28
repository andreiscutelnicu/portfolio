import { useState, type FormEvent } from 'react'

export function AuditForm({ isLoading, onSubmit }: { isLoading: boolean; onSubmit: (url: string) => void }) {
  const [url, setUrl] = useState('')
  const [validationError, setValidationError] = useState<string | null>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmedUrl = url.trim()

    try {
      const parsedUrl = new URL(trimmedUrl)
      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        throw new Error('unsupported protocol')
      }
      setValidationError(null)
      onSubmit(trimmedUrl)
    } catch {
      setValidationError('Enter a complete website URL, such as https://www.youtube.com.')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="audit-url">Website URL</label>
      <input
        id="audit-url"
        type="url"
        value={url}
        placeholder="https://www.youtube.com"
        onChange={(event) => {
          setUrl(event.target.value)
          setValidationError(null)
        }}
        aria-invalid={validationError ? 'true' : undefined}
        aria-describedby={validationError ? 'audit-url-error' : undefined}
        required
      />
      {validationError && <p id="audit-url-error" role="alert">{validationError}</p>}
      <button type="submit" disabled={isLoading}>{isLoading ? 'Auditing...' : 'Run audit'}</button>
    </form>
  )
}