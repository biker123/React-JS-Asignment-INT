import React from "react";

export default function ProductCard({ productDataProps }) {
  // destructuring //
  const { title, description, tags } = productDataProps;
  return (
    <div className="product-card-main">
      <h2>{title}</h2>
      <p>{description}</p>

      <div className="tags-cls-inner">
        <div className="row g-3">
          {tags.map((curTag, index) => (
            <div key={index} className="col-lg-6 col-md-6 col-sm-12 m-0">
              <p>{curTag}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
