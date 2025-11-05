'use client'

import { useState } from 'react'
import { bookContent } from './bookContent'

export default function Home() {
  const [currentPage, setCurrentPage] = useState(0)

  const nextPage = () => {
    if (currentPage < bookContent.length - 1) {
      setCurrentPage(currentPage + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const goToPage = (pageNum: number) => {
    setCurrentPage(pageNum)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="book-container">
      <header className="book-header">
        <h1 className="book-title">स्वामी विवेकानंद</h1>
        <p className="book-subtitle">जीवन, विचार आणि कार्य</p>
        <p style={{ fontSize: '0.9rem', color: '#666' }}>संपूर्ण ग्रंथ - ३०० पृष्ठे</p>
      </header>

      <nav className="navigation">
        <button
          className="nav-button"
          onClick={prevPage}
          disabled={currentPage === 0}
        >
          ← मागील पान
        </button>
        <span className="page-info">
          पृष्ठ {currentPage + 1} / {bookContent.length}
        </span>
        <button
          className="nav-button"
          onClick={nextPage}
          disabled={currentPage === bookContent.length - 1}
        >
          पुढील पान →
        </button>
      </nav>

      <main className="page-content">
        {bookContent[currentPage].isTOC ? (
          <div>
            <h1>{bookContent[currentPage].title}</h1>
            <div className="toc">
              {bookContent.map((page, index) => (
                !page.isTOC && (
                  <div
                    key={index}
                    className="toc-item"
                    onClick={() => goToPage(index)}
                  >
                    {index}. {page.title}
                  </div>
                )
              ))}
            </div>
          </div>
        ) : (
          <div dangerouslySetInnerHTML={{ __html: bookContent[currentPage].content }} />
        )}
      </main>

      <nav className="navigation" style={{ borderTop: '2px solid #eee', borderBottom: 'none' }}>
        <button
          className="nav-button"
          onClick={prevPage}
          disabled={currentPage === 0}
        >
          ← मागील पान
        </button>
        <span className="page-info">
          पृष्ठ {currentPage + 1} / {bookContent.length}
        </span>
        <button
          className="nav-button"
          onClick={nextPage}
          disabled={currentPage === bookContent.length - 1}
        >
          पुढील पान →
        </button>
      </nav>
    </div>
  )
}
