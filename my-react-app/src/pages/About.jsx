import React, { useState, useEffect } from "react";
import { ShieldCheck, Truck, Headphones } from "lucide-react";
import PageHeader from "../assets/components/PageHeader";
import img1 from "../assets/imgs/istockphoto-1124717274-612x612.jpg";
import img2 from "../assets/imgs/istockphoto-986657242-612x612.jpg";

function About() {
  const images = [img1, img2];
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent(current === 0 ? images.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === images.length - 1 ? 0 : current + 1);
  };
  const features = [
    {
      title: "Premium Quality",
      icon: <ShieldCheck size={36} className="mx-auto text-black mb-4" />,
    },
    {
      title: "Fast Delivery",
      icon: <Truck size={36} className="mx-auto text-black mb-4" />,
    },
    {
      title: "24/7 Support",
      icon: <Headphones size={36} className="mx-auto text-black mb-4" />,
    },
  ];

  // Auto slide every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(interval); // cleanup on unmount
  }, [images.length]);

  return (
    <>
      <PageHeader
        title="About Us"
        subtitle="We provide high-quality fashion products for modern lifestyles."
      />

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Who We Are</h2>
            <p className="text-gray-600 mb-4">
              Shop.co is a modern fashion store delivering premium quality
              clothing with fast delivery and excellent customer service.
            </p>
            <p className="text-gray-600">
              Our mission is to make online shopping easy, affordable and
              enjoyable for everyone.
            </p>
          </div>

          <div className="relative h-96 rounded-lg flex items-center justify-center overflow-hidden">
            <img
              src={images[current]}
              alt={`Slide ${current + 1}`}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {features.map((item) => (
            <div
              key={item.title}
              className="p-6 border rounded-lg text-center hover:shadow-lg transition"
            >
              {item.icon}
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">
                We ensure the best experience for our customers.
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default About;
