import React from "react";

interface Props {
  setCategory: (c: string) => void;
  setMin: (v: number | "") => void;
  setMax: (v: number | "") => void;
}

export default function Filter({ setCategory, setMin, setMax }: Props) {
  return (
    <div style={{ display: "flex", gap: "16px", marginBottom: "20px" }}>
      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="">--Danh mục--</option>
        <option value="Điện tử">Điện tử</option>
        <option value="Quần áo">Quần áo</option>
        <option value="Đồ ăn">Đồ ăn</option>
        <option value="Sách">Sách</option>
        <option value="Khác">Khác</option>
      </select>

      <input
        type="number"
        placeholder="Giá min"
        onChange={(e) => setMin(e.target.value === "" ? "" : +e.target.value)}
      />

      <input
        type="number"
        placeholder="Giá max"
        onChange={(e) => setMax(e.target.value === "" ? "" : +e.target.value)}
      />
    </div>
  );
}
