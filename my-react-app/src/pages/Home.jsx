// import React from "react";
// import { useDispatch } from "react-redux";
// import { setselectedCateagry } from "../features/ProductSlice"; // সঠিক path ঠিক করো
// import ProductGrid from "../assets/components/ProductGrid";
// import Footer from "../assets/components/Footer";

// const Categories = ["All", "Shirt", "T-shirt", "Jeans"];

// function Home() {
//   const dispatch = useDispatch();

//   return (
//     <div>
//       <div className="bg min-h-screen flex items-center px-6 md:px-20 py-10">
//         <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
//           {/* বাম পাশ: Text Content */}
//           <div className="flex flex-col space-y-6">
//             <h1
//               className="
//    font-extrabold leading-tight text-black text-3xl sm:text-4xl md:text-3xl lg:text-6xl xl:text-7xl"
//             >
//               FIND CLOTHES THAT MATCHES YOUR STYLE
//             </h1>

//             <p className="text-gray-600 text-lg max-w-md">
//               Browse through our diverse range of meticulously crafted garments,
//               designed to bring out your individuality and cater to your sense
//               of style.
//             </p>

//             <button className="bg-black text-white px-10 py-4 rounded-full w-fit text-lg font-medium hover:bg-gray-800 transition-all">
//               Shop Now
//             </button>

//             {/* Stats Section */}
//             <div className="flex flex-wrap gap-8 pt-8">
//               <div>
//                 <h2 className="text-3xl font-bold">200+</h2>
//                 <p className="text-gray-500 text-sm">International Brands</p>
//               </div>
//               <div className="border-l border-gray-300 h-12 hidden md:block"></div>
//               <div>
//                 <h2 className="text-3xl font-bold">2,000+</h2>
//                 <p className="text-gray-500 text-sm">High-Quality Products</p>
//               </div>
//               <div className="border-l border-gray-300 h-12 hidden md:block"></div>
//               <div>
//                 <h2 className="text-3xl font-bold">30,000+</h2>
//                 <p className="text-gray-500 text-sm">Happy Customers</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="container mx-auto my-10 px-4">
//         {/* Categories */}
//         <div className="flex gap-4 flex-wrap">
//           {Categories.map((cat) => (
//             <button
//               key={cat}
//               className="bg-gray-300 py-2 px-4 rounded-md text-black 
//                          active:scale-105 hover:bg-zinc-400 
//                          transition-all ease-in"
//               onClick={() => dispatch(setselectedCateagry(cat))}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>

//         <ProductGrid />
//       </div>

//       <Footer />
//     </div>
//   );
// }

// export default Home;


import React from "react";
import { useDispatch } from "react-redux";
import { setselectedCateagry } from "../features/ProductSlice";
import ProductGrid from "../assets/components/ProductGrid";
import Footer from "../assets/components/Footer";

const Categories = ["All", "Shirt", "T-shirt", "Jeans"];

function Home() {
  const dispatch = useDispatch();

  return (
    <div>
      {/* HERO SECTION */}
      <div className="bg min-h-screen flex items-center px-6 md:px-20 py-14">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          
          {/* LEFT CONTENT */}
          <div className="flex flex-col space-y-6 text-center md:text-left">
            
            <h1
              className="
                font-extrabold leading-tight text-black
                text-3xl
                sm:text-4xl
                md:text-5xl
                lg:text-6xl
                xl:text-7xl
                max-w-[650px]
              "
            >
              FIND CLOTHES THAT MATCHES YOUR STYLE
            </h1>

            <p className="text-gray-600 text-lg max-w-md mx-auto md:mx-0">
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your individuality and cater to your sense
              of style.
            </p>

            <button
              className="
                bg-black text-white
                px-10 py-4
                rounded-full
                text-lg font-medium
                hover:bg-gray-800
                transition-all
                w-full sm:w-fit
              "
            >
              Shop Now
            </button>

            {/* STATS */}
            <div className="flex flex-wrap justify-center md:justify-start gap-8 pt-8">
              <div>
                <h2 className="text-3xl font-bold">200+</h2>
                <p className="text-gray-500 text-sm">International Brands</p>
              </div>

              <div className="border-l border-gray-300 h-12 hidden md:block"></div>

              <div>
                <h2 className="text-3xl font-bold">2,000+</h2>
                <p className="text-gray-500 text-sm">High-Quality Products</p>
              </div>

              <div className="border-l border-gray-300 h-12 hidden md:block"></div>

              <div>
                <h2 className="text-3xl font-bold">30,000+</h2>
                <p className="text-gray-500 text-sm">Happy Customers</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* PRODUCTS SECTION */}
      <div className="container mx-auto my-10 px-4">
        
        {/* Categories */}
        <div className="flex gap-4 flex-wrap justify-center md:justify-start">
          {Categories.map((cat) => (
            <button
              key={cat}
              className="
                bg-gray-300 py-2 px-4 rounded-md text-black
                hover:bg-zinc-400
                active:scale-105
                transition-all
              "
              onClick={() => dispatch(setselectedCateagry(cat))}
            >
              {cat}
            </button>
          ))}
        </div>

        <ProductGrid />
      </div>

      <Footer />
    </div>
  );
}

export default Home;
