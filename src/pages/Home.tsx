import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";
import Pagination from "../components/Pagination";

export default function Home() {
  const { products } = useContext(ProductContext);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMin] = useState<number | "">("");
  const [maxPrice, setMax] = useState<number | "">("");
  const [page, setPage] = useState(1);

  const nav = useNavigate();

  const filtered = products.filter(p =>
    p.ten.toLowerCase().includes(search.toLowerCase()) &&
    (category ? p.danhMuc === category : true) &&
    (minPrice !== "" ? p.gia >= minPrice : true) &&
    (maxPrice !== "" ? p.gia <= maxPrice : true)
  );

  const perPage = 6;
  const totalPage = Math.ceil(filtered.length / perPage);
  const start = (page - 1) * perPage;
  const show = filtered.slice(start, start + perPage);

  return (
    <div>
      <h1>Danh sách sản phẩm</h1>

      <SearchBar search={search} setSearch={setSearch} />
      <Filter setCategory={setCategory} setMin={setMin} setMax={setMax} />

      <button
        style={{ marginBottom: "16px", padding: "8px 16px" }}
        onClick={() => nav("/add")}
      >
        Thêm sản phẩm
      </button>

      <ProductList products={show} />

      <Pagination page={page} totalPage={totalPage} setPage={setPage} />
    </div>
  );
}
