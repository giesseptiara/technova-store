import { useEffect } from "react";

import {
  productService,
} from "../services/productService";

import {
  useProductStore,
} from "../store/productStore";

export default function useProducts() {

  const {
    products,
    setProducts,
    loading,
    setLoading,
  } = useProductStore();

  useEffect(() => {

    const fetchProducts =
      async () => {

        try {

          setLoading(true);

          const data =
            await productService.getProducts();

          setProducts(data);

        } catch (err) {

          console.log(err);

        } finally {

          setLoading(false);

        }
      };

    fetchProducts();

  }, []);

  return {
    products,
    loading,
  };
}