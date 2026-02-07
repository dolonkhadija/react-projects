import React from 'react';
import { Link } from 'react-router-dom';

function ProductCard({ product }) {

  return (
    <Link to={`/product/${product.id}`}>
      <div className="shadow-lg rounded-md cursor-pointer mt-9">
        <img
          src={product.image}
          alt={product.title}
          className=" w-full h-100 object-cover rounded-t-md p-8"
        />
        <div className="p-3">
          <h3 className="font-semibold">{product.title.substring (0 , 25) +"....."}</h3>
         
          <p className=' text-sm text-zinc-500 border-b-2 border-zinc-200 pb-4'>${product.description.substring (0 , 75) +"....."}</p>
          <div className="flex justify-between mt-4 items-center">
             <p className="text-gray-600 text-xl font-semibold">${product.price}</p>
             <p>View details</p>

          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
