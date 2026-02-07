
import React from "react";
import { LucideShoppingCart } from 'lucide-react';
import { useParams, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../features/CartSlice"; 


function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = useSelector((state) =>
    state.product.items.find((p) => p.id === parseInt(id))
  );

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold mb-4">
          Product Not Found
        </h2>
        <Link
          to="/"
          className="text-blue-600 hover:text-blue-800"
        >
          Return to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back button */}
      <Link to="/" className="mb-8 inline-block text-sm text-blue-600">
        ← Back to Products
      </Link>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

        {/* Image Section */}
        <div className="shadow-md p-4 rounded w-[600px] max-w-full">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-[400px] object-contain"
          />
        </div>

        {/* Content Section */}
        <div>

          {/* Title */}
          <h1 className="text-3xl font-bold mb-4">
            {product.title}
          </h1>

          {/* Description */}
          <p className="text-gray-600 mb-6">
            {product.description}
          </p>

          {/* Price */}
          <div className="mb-6">
            <span className="text-3xl font-bold">
              ${product.price}
            </span>
          </div>

          {/* Category */}
          <div className="mb-6">
            <h3 className="font-semibold mb-2">Category</h3>
            <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm">
              {product.category}
            </span>
          </div>

          {/* Button */}
          <button className="w-full md:w-auto bg-zinc-200 px-8 py-3 rounded-md flex items-center justify-center gap-2 hover:bg-zinc-300 transition" onClick={()=>dispatch(addToCart(product))}>
            <LucideShoppingCart />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
