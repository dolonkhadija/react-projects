import React from "react";
import { Facebook,Twitter,Youtube,Instagram,} from "lucide-react";
import { Link } from 'react-router-dom';


function Footer() {
  return (
    <footer className="bg-slate-900 shadow-md px-6 md:px-20">
      <div className="container mx-auto px-4 py-8">
        <div className="min-h-16 ">
          <div className="flex justify-between items-start md:items-center flex-col md:flex-row">
            <h2 className="text-4xl font-bold text-white">
              Subscribe Our Newsletter
            </h2>

            <form className="md:w-1/3 w-full mt-9 md:mt-0 self-start relative bg-white ">
              <input
                type="text"
                placeholder="Enter Your Email"
                className="py-4 px-4 rounded shadow-md w-full"
              />
        

              <button className="bg-gray-400 py-3 px-4 rounded-full absolute right-3 top-1">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="bg-slate-800 text-white py-6">
        <div className="container mx-auto px-4">
          <div className=" grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            <div>
          
                 <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nam accusantium fugiat non officiis ratione alias sit ad eos eveniet vero!</p>
                 <div className="flex items-center gap-8 mt-5">
                  <Facebook size={35} className="bg-white text-black rounded-md p-2"/>
                   <Twitter size={35} className="bg-white text-black rounded-md p-2"/>
                    <Youtube size={35} className="bg-white text-black rounded-md p-2"/>
                     <Instagram size={35} className="bg-white text-black rounded-md p-2"/> 



                 </div>
            </div>
         
             <div>
              <h2 className="text-2xl font-semibold my-4">Pages</h2>

              <ul>
                <li><Link id="/">Home</Link></li>
                <li><Link id="/">About</Link></li>
                <li><Link id="/">FAQs</Link></li>
                <li><Link id="/">Contact</Link></li>
              </ul>
             </div>
                <div>
              <h2 className="text-2xl font-semibold my-4">Categories</h2>

              <ul>
                <li><Link id="/">All</Link></li>
                <li><Link id="/">Shirt</Link></li>
                <li><Link id="/">T-shirt</Link></li>
                <li><Link id="/">Jeans</Link></li>
              </ul>
             </div>
               <div>
                  <h2 className="text-2xl font-semibold my-4">Category</h2>
                  <p>70 washtong,Squere south, my1000, United Stases</p>
                  <p>01765895423</p>
                  <p>01734567893</p>

               </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto text-center py-4 text-white">
        <p>Copyright &copy; 2025Onlineittuts</p>
      </div>
    </footer>
  );
}

export default Footer;
