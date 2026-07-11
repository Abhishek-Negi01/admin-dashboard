import { useContext } from "react";
import { ProductContext } from "@/context/ProductContext";

export function useProductStatus() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProductStatus must be used within a ProductProvider");
  }
  return context;
}
