import React, { useContext } from "react";
import { Product } from "../types/Product";
import { useNavigate } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";

export default function ProductCard({ product }: { product: Product }) {
  const { deleteProduct } = useContext(ProductContext);
  const nav = useNavigate();

  return (
    <div className="card">
      <h3>{product.ten}</h3>
      <p><strong>Giá:</strong> {product.gia.toLocaleString()} đ</p>
      <p><strong>Danh mục:</strong> {product.danhMuc}</p>
      <p><strong>Số lượng:</strong> {product.soLuong}</p>

      <button onClick={() => nav(`/products/${product.id}`)}>
        Chi tiết
      </button>

      <button onClick={() => nav(`/edit/${product.id}`)}>
        Sửa
      </button>

      <button
        onClick={() =>
          window.confirm("Bạn có chắc chắn muốn xóa?") &&
          deleteProduct(product.id)
        }
      >
        Xóa
      </button>
    </div>
  );
}
