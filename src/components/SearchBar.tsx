import React from "react";

interface Props {
  search: string;
  setSearch: (v: string) => void;
}

export default function SearchBar({ search, setSearch }: Props) {
  return (
    <div style={{ margin: "16px 0" }}>
      <input
        placeholder="Tìm sản phẩm..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "300px", padding: "8px" }}
      />
    </div>
  );
}
