import React from "react";

function PageHeader({ title, subtitle }) {
  return (
    <div className="bg-gray-100 py-16 text-center">
      <h1 className="text-3xl md:text-4xl font-bold mb-3">{title}</h1>
      {subtitle && (
        <p className="text-gray-600 max-w-xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
}

export default PageHeader;
