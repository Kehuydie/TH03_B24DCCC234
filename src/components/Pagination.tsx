import React from "react";

interface Props {
  page: number;
  totalPage: number;
  setPage: (p: number) => void;
}

export default function Pagination({ page, totalPage, setPage }: Props) {
  return (
    <div style={{ marginTop: "20px" }}>
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Previous
      </button>

      <span style={{ margin: "0 12px" }}>
        Trang {page} / {totalPage}
      </span>

      <button
        disabled={page === totalPage}
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>
    </div>
  );
}
