
import { useState, useEffect, useRef, useCallback } from "react";
import axios from "axios";
import ProductCard from "../components/Productcard";

const API_URL = "https://dummyjson.com/products";
const LIMIT = 8;

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState("");

  const observerTarget = useRef(null);

  // Refs prevent duplicate requests and keep track of pagination.
  const loadingRef = useRef(false);
  const skipRef = useRef(0);
  const hasMoreRef = useRef(true);

  // Fetch products
  const fetchProducts = useCallback(async () => {
    if (loadingRef.current || !hasMoreRef.current) return;

    loadingRef.current = true;
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(API_URL, {
        params: {
          limit: LIMIT,
          skip: skipRef.current,
        },
      });

      const newProducts = response.data.products;

      setProducts((prev) => [...prev, ...newProducts]);

      skipRef.current += newProducts.length;
//
      const moreProducts = skipRef.current < response.data.total;

      hasMoreRef.current = moreProducts;
      setHasMore(moreProducts);
    } catch (err) {
      setError("Failed to load products. Please try again.");
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, []);

  // Fetch the first batch when the component loads
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Infinite scrolling
  useEffect(() => {
    const target = observerTarget.current;

    if (!target || !hasMore || loading || error) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchProducts();
        }
      },
      {
        root: null,
        rootMargin: "200px",
        threshold: 0,
      }
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [fetchProducts, hasMore, loading, error]);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">

      <h1 className="mb-8 text-center text-3xl font-bold text-gray-800">
        Our Products
      </h1>

      {/* Product Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <p className="mt-8 text-center text-gray-600">
          Loading products...
        </p>
      )}

      {/* Error */}
      {error && (
        <div className="mt-8 text-center">
          <p className="text-red-500">{error}</p>

          <button
            onClick={fetchProducts}
            className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-white"
          >
            Retry
          </button>
        </div>
      )}

      {/* End of products */}
      {!hasMore && products.length > 0 && (
        <p className="mt-8 text-center text-gray-500">
          You have reached the end!
        </p>
      )}

      {/* Observer target */}
      <div ref={observerTarget} className="h-10" />

    </div>
  );
}

export default ProductList;
