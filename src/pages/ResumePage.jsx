
import { useEffect, useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'

const resumeUrl = `${import.meta.env.BASE_URL}resume 5.0.pdf`

export default function ResumePage() {
  const [pdfAvailable, setPdfAvailable] = useState(null)

  useEffect(() => {
    fetch(resumeUrl, { method: 'HEAD' })
      .then((response) => {
        const contentType = response.headers.get('content-type') || ''

        setPdfAvailable(
          response.ok && contentType.includes('application/pdf')
        )
      })
      .catch(() => setPdfAvailable(false))
  }, [])

  return (
    <div className="wrap page-content resume-page">

      <div className="resume-heading">
        <SectionHeading
          eyebrow="DOCUMENT / 01"
          title="My resume."
          description="A closer look at my experience, technical background, and professional journey."
        />

        <div className="resume-actions">
          <a
            href={resumeUrl}
            download="Resume.pdf"
            className="resume-button resume-download"
            aria-disabled={!pdfAvailable}
            onClick={(event) => {
              if (!pdfAvailable) event.preventDefault()
            }}
          >
            <span>↓</span>
            DOWNLOAD PDF
          </a>
        </div>
      </div>

      {pdfAvailable === null ? (
        <p>Checking resume availability...</p>
      ) : pdfAvailable ? (
        <div className="resume-document">
          <iframe
            src={resumeUrl}
            title="My Resume"
            className="resume-viewer"
          />
        </div>
      ) : (
        <p className="empty-state">
          Resume PDF is currently unavailable.
        </p>
      )}

    </div>
  )
}
