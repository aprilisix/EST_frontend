'use client';

import { useRouter } from 'next/navigation';
import type { PaginationMeta } from '@/types/report-types';

interface PaginationProps {
  pagination: PaginationMeta;
  formAction?: string;
  extraParams?: Record<string, string | number | undefined>;
  onPageChange?: (page: number) => void;
}

export default function Pagination({
  pagination,
  formAction,
  extraParams = {},
  onPageChange,
}: PaginationProps) {
  const router = useRouter();
  const { currentPage, perPage, totalPages } = pagination;

  const pageRange = 2;
  let startPage = Math.max(1, currentPage - pageRange);
  let endPage = Math.min(totalPages, currentPage + pageRange);

  if (startPage <= 0) startPage = 1;
  if (endPage > totalPages) endPage = totalPages;

  const goToPage = (page: number) => {
    if (onPageChange) {
      // ถ้ามี callback ใช้ state-driven pagination
      onPageChange(page);
    } else {
      const params = new URLSearchParams();
      params.set('currentPage', String(page));
      params.set('perPage', String(perPage));
      Object.entries(extraParams).forEach(([k, v]) => {
        if (v !== undefined && v !== '') params.set(k, String(v));
      });
      router.push(`${formAction}?${params.toString()}`);
    }
  };

  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Page navigation">
      <div className="d-flex justify-content-end mt-3">
        <ul className="pagination">
          {/* Previous */}
          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
            <button
              className="page-link"
              onClick={() => goToPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </button>
          </li>

          {/* First page + ellipsis */}
          {startPage > 1 && (
            <>
              <li className="page-item">
                <button className="page-link" onClick={() => goToPage(1)}>1</button>
              </li>
              {startPage > 2 && (
                <li className="page-item disabled">
                  <span className="page-link">…</span>
                </li>
              )}
            </>
          )}

          {/* Page numbers */}
          {Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i).map(
            (page) => (
              <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
                <button className="page-link" onClick={() => goToPage(page)}>{page}</button>
              </li>
            )
          )}

          {/* Last page + ellipsis */}
          {endPage < totalPages && (
            <>
              {endPage < totalPages - 1 && (
                <li className="page-item disabled">
                  <span className="page-link">…</span>
                </li>
              )}
              <li className="page-item">
                <button className="page-link" onClick={() => goToPage(totalPages)}>{totalPages}</button>
              </li>
            </>
          )}

          {/* Next */}
          <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
            <button
              className="page-link"
              onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}