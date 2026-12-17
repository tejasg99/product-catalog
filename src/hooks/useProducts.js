"use client";

import { useEffect, useState } from "react";
import { fetchProducts } from "@/lib/api";

// Loads the products once and tracks the request's progress.
// `status` is "loading", "error" or "success". One value instead of separate
// isLoading / isError flags means the two can never be true at the same time.
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  // Only used to re-run the effect below: each retry adds 1.
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const loadedProducts = await fetchProducts(controller.signal);
        setProducts(loadedProducts);
        setStatus("success");
      } catch (error) {
        // We cancelled this request ourselves (see the cleanup below), so it
        // is not a real failure and the user shouldn't see an error.
        if (controller.signal.aborted) return;

        console.error(error);
        setStatus("error");
      }
    }

    loadProducts();

    // Cleanup: cancel the request if the component unmounts or we retry.
    // In development, React Strict Mode runs effects twice on purpose, so
    // seeing one cancelled request in the Network tab is expected.
    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setStatus("loading");
    setAttempt((current) => current + 1);
  }

  return { products, status, retry };
}
