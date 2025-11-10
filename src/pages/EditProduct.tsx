import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import { useParams, useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";

export default function EditProduct() {
  const { id } = useParams();
  const { products, updateProduct } = useContext(ProductContext);
  const nav = useNavigate();

  const prod = products.find(p => p.id === Number(id));
  if (!prod) return <p>Không tìm thấy sản phẩm</p>;

  const submit = (data: any) => {
    updateProduct({ id: prod.id, ...data });
    nav("/");
  };

  return (
    <div>
      <h2>Chỉnh sửa sản phẩm</h2>
      <ProductForm initial={prod} onSubmit={submit} />
    </div>
  );
}
