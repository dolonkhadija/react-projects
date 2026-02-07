// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';

// import Navbar from "./assets/components/Navbar";
// import Home from './pages/Home';
// import ProductDetails from './pages/ProductDetails';
// import CartPage from './pages/CartPage';
// import { Provider } from 'react-redux';
// import { store } from './App/Store';
// import { About } from './pages/About';
// import { FAQs} from './pages/FAQs';
// import { Contact } from './pages/Contact';

// function App() {
//   return (
//     <Provider store={store}>
//       <BrowserRouter>
//         <Navbar />

//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/product" element={<ProductDetails />} />
//           <Route path="/cart" element={<CartPage />} />
//              <Route path="/product/:id" element={<ProductDetails />} />
//              <Route path="/" element={<About />} />
//              <Route path="/" element={<FAQs />} />
//              <Route path="/" element={<Contact/>} />
//         </Routes>
//       </BrowserRouter>
//     </Provider>
//   );
// }

// export default App;
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";

import Navbar from "./assets/components/Navbar";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import CartPage from "./pages/CartPage";
import About from "./pages/About";
import FAQs from "./pages/FAQs";
import Contact from "./pages/Contact";
import Checkout from "./pages/Checkout";


import { store } from "./App/Store";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
