import { useParams } from "react-router-dom";
import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { products } = useContext(ProductContext);

  const p = products.find(p => p.id === Number(id));

  if (!p) return <p>Không tìm thấy sản phẩm</p>;

  return (
    <div>
      <h1>{p.ten}</h1>
      <p>Danh mục: {p.danhMuc}</p>
      <p>Giá: {p.gia}</p>
      <p>Số lượng: {p.soLuong}</p>
      <p>Mô tả: {p.moTa}</p>
    </div>
  );
}
