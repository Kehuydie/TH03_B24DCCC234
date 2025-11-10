import React, { useState } from "react";
import { Product } from "../types/Product";

interface Props {
  initial?: Partial<Product>;
  onSubmit: (data: Omit<Product, "id">) => void;
}

export default function ProductForm({ initial, onSubmit }: Props) {
  const [ten, setTen] = useState(initial?.ten || "");
  const [danhMuc, setDanhMuc] = useState(initial?.danhMuc || "");
  const [gia, setGia] = useState(initial?.gia || 0);
  const [soLuong, setSL] = useState(initial?.soLuong || 0);
  const [moTa, setMT] = useState(initial?.moTa || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (ten.length < 3) return alert("Tên phải >= 3 ký tự");
    if (gia <= 0) return alert("Giá phải > 0");
    if (soLuong <= 0) return alert("Số lượng phải > 0");
    if (!danhMuc) return alert("Chọn danh mục");

    onSubmit({
      ten, danhMuc, gia, soLuong, moTa
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={ten} onChange={e => setTen(e.target.value)} placeholder="Tên" />
      <select value={danhMuc} onChange={e => setDanhMuc(e.target.value)}>
        <option value="">--Danh mục--</option>
        <option>Điện tử</option>
        <option>Quần áo</option>
        <option>Đồ ăn</option>
        <option>Sách</option>
        <option>Khác</option>
      </select>
      <input type="number" value={gia} onChange={e => setGia(+e.target.value)} placeholder="Giá" />
      <input type="number" value={soLuong} onChange={e => setSL(+e.target.value)} placeholder="Số lượng" />
      <textarea value={moTa} onChange={e => setMT(e.target.value)} placeholder="Mô tả" />

      <button type="submit">Tạo mới sản phẩm</button>
    </form>
  );
}
