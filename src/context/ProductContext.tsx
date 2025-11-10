import React, { createContext, useReducer, ReactNode } from "react";
import { Product } from "../types/Product";
import { productReducer } from "./productReducer";
import { ProductData } from "../data/ProductData";

interface ProductContextType {
  products: Product[];
  addProduct: (p: Product) => void;
  updateProduct: (p: Product) => void;
  deleteProduct: (id: number) => void;
}

export const ProductContext = createContext<ProductContextType>({
  products: [],
  addProduct: () => {},
  updateProduct: () => {},
  deleteProduct: () => {}
});

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [products, dispatch] = useReducer(productReducer, ProductData);

  const addProduct = (product: Product) => dispatch({ type: "ADD_PRODUCT", payload: product });
  const updateProduct = (product: Product) => dispatch({ type: "UPDATE_PRODUCT", payload: product });
  const deleteProduct = (id: number) => dispatch({ type: "DELETE_PRODUCT", payload: id });

  return (
    <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
};
