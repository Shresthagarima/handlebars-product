
import React, { useState, useEffect } from "react";
import Handlebars from "handlebars";
import "./App.css";

// 1. Register Custom Handlebars Helper
Handlebars.registerHelper("formatCurrency", function (price) {
  return "$" + Number(price).toFixed(2);
});

// 2. Create Handlebars Template
const productTemplate = `
  <div class="product-card">

    <h2 class="product-title">
      {{title}}
    </h2>

    <div class="price-section">
      <p class="price">
        Price: {{formatCurrency price}}
      </p>
    </div>

    <p class="discount">
      Discount: {{discountPercentage}}%
    </p>

    <h3>Product Tags</h3>

    <div class="tags">
      {{#each tags}}
        <span class="{{#if @first}}first-tag{{else}}tag{{/if}}">
          {{this}}
        </span>
      {{/each}}
    </div>

  </div>
`;

// 3. Compile Handlebars Template
const compiledTemplate = Handlebars.compile(productTemplate);

// 4. Main React Component
function App() {

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 5. Fetch Product Data from API
  useEffect(() => {

    const fetchProduct = async () => {
      try {
        const response = await fetch(
          "https://dummyjson.com/products/1"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch product data");
        }

        const data = await response.json();

        setProduct(data);

      } catch (err) {
        setError(err.message);

      } finally {
        setLoading(false);
      }
    };

    fetchProduct();

  }, []);

  // 6. Display Loading Message
  if (loading) {
    return (
      <div className="container">
        <h2>Loading product...</h2>
      </div>
    );
  }

  // 7. Display Error Message
  if (error || !product) {
    return (
      <div className="container">
        <h2>{error || "Product not found!"}</h2>
      </div>
    );
  }

  // 8. Pass API Data to Handlebars Template
  const html = compiledTemplate({
    title: product.title,
    price: product.price,
    discountPercentage: product.discountPercentage,
    tags: product.tags || [],
  });

  // 9. Display Product Details
  return (
    <div className="container">

      <h1>Custom Handlebars Helpers</h1>

      <p className="subtitle">
        Product Details Using Filtered API Data
      </p>

      <div dangerouslySetInnerHTML={{ __html: html }} />

    </div>
  );
}

export default App;
