import React, { useState } from "react";

const Pagination = ({ totalPages = 30 }) => {
  const [currentPage, setCurrentPage] = useState(3); // default current page

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const renderPageNumbers = () => {
    const pages = [];

    for (let i = 1; i <= 3; i++) {
      pages.push(i);
    }

    if (currentPage > 4) {
      pages.push("...");
    }

    for (let i = currentPage - 1; i <= currentPage + 1; i++) {
      if (i > 3 && i < totalPages - 1) {
        pages.push(i);
      }
    }

    if (currentPage < totalPages - 3) {
      pages.push("...");
    }

    for (let i = totalPages - 2; i <= totalPages; i++) {
      if (i > 3) pages.push(i);
    }

    const uniquePages = [...new Set(pages)].filter(
      (p) => p <= totalPages && p >= 1
    );

    return uniquePages.map((page, idx) =>
      page === "..." ? (
        <span key={idx} className="px-2 text-gray-400">
          ...
        </span>
      ) : (
        <button
          key={page}
          onClick={() => goToPage(page)}
          className={`w-8 h-8 rounded-md text-sm flex items-center justify-center ${
            page === currentPage
              ? "bg-purple-100 text-purple-700 font-semibold"
              : "text-gray-500 hover:bg-gray-100"
          }`}
        >
          {page}
        </button>
      )
    );
  };

  return (
    <div className="flex items-center justify-between w-full  py-6">
      <div className="text-sm text-gray-500">
        Page {currentPage} of {totalPages}
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="flex items-center px-3 py-2 border rounded-md text-sm text-gray-700 hover:bg-gray-100 disabled:opacity-50"
        >
          ← Previous
        </button>
        <div className="flex items-center space-x-1">{renderPageNumbers()}</div>
        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="flex items-center px-3 py-2 border rounded-md text-sm text-gray-700 hover:bg-gray-100 disabled:opacity-50"
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default Pagination;
