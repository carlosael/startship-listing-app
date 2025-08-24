import React from 'react';

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  hasNext,
  hasPrev,
}) {
  const getVisiblePages = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      let start = Math.max(1, currentPage - 2);
      let end = Math.min(totalPages, currentPage + 2);

      if (currentPage <= 3) {
        end = Math.min(totalPages, 5);
      }
      if (currentPage >= totalPages - 2) {
        start = Math.max(1, totalPages - 4);
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
    }

    return pages;
  };

  const visiblePages = getVisiblePages();

  return (
    <div className='pagination'>
      <button
        className={`pagination-btn ${!hasPrev ? 'disabled' : ''}`}
        onClick={() => hasPrev && onPageChange(currentPage - 1)}
        disabled={!hasPrev}
      >
        {'<'} Previous
      </button>

      {visiblePages.map((page) => (
        <button
          key={page}
          className={`pagination-btn ${page === currentPage ? 'active' : ''}`}
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}

      {totalPages > 5 && currentPage < totalPages - 2 && (
        <>
          <span className='pagination-ellipsis'>...</span>
          <button
            className='pagination-btn'
            onClick={() => onPageChange(totalPages)}
          >
            {totalPages}
          </button>
        </>
      )}

      <button
        className={`pagination-btn ${!hasNext ? 'disabled' : ''}`}
        onClick={() => hasNext && onPageChange(currentPage + 1)}
        disabled={!hasNext}
      >
        Next {'>'}
      </button>
    </div>
  );
}
