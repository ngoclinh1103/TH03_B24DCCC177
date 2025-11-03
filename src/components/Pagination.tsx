import React from 'react';

export type PaginationProps = {
  current: number;
  totalPages: number;
  onPageChange: (p: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({ current, totalPages, onPageChange }) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <div className="pagination">
      <button disabled={current === 1} onClick={() => onPageChange(current - 1)}>Previous</button>
      {pages.map((p) => (
        <button key={p} className={p === current ? 'active' : ''} onClick={() => onPageChange(p)}>{p}</button>
      ))}
      <button disabled={current === totalPages} onClick={() => onPageChange(current + 1)}>Next</button>
    </div>
  );
};

export default Pagination;
