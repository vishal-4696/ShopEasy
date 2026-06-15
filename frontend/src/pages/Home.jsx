import ProductCard from "../components/ProductCard";
import React from "react";
import { useState, useEffect } from "react";
import { fetchProducts } from "../utils/api";

function Home() {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
        setLoading(false);
      } catch (error) {
        setError("failed to fetch products");
        setLoading(false);
      }
    };
    getProducts();
  }, []);

  if(loading){
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl text-gray-500">Loading products... ⏳</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="bg-blue-600 text-white text-center py-16 px-4">
        <h1 className="font-bold mb-3 text-4xl">Welcome to ShopEasy 🛒</h1>
        <p className="font-semibold text-lg text-blue-100 mt-5">
          Best deals on top products
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl text-gray-700 font-bold mb-6">All Products ({products.length})</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              productId={product._id}
              name={product.name}
              price={product.price}
              image={product.image}
              category={product.category}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
