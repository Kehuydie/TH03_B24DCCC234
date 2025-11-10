import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductForm from "../components/ProductForm";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const { addProduct, products } = useContext(ProductContext);
  const nav = useNavigate();

  const submit = (data: any) => {
    addProduct({ id: products.length + 1, ...data });
    nav("/");
  };

  return (
    <div>
      <h2>Thêm sản phẩm</h2>
      <ProductForm onSubmit={submit} />
    </div>
  );
}
