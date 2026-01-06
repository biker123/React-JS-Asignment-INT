import React, { useEffect, useState } from "react";
import { generateProductContent } from "../Services/AIService";
import ProductCard from "../Components/ProductCard";

export default function ProductMain() {
  // input state enter value //
  const [productNameInputVal, setProductInputVal] = useState("");
  const [categoryVal, setCategoryVal] = useState("");

  // AI Response Backend So Need State to store data //
  const [productData, setProductData] = useState(null);

  // use effect state //
  const [triggerGenerateVal, setTriggerGenerateVal] = useState(false);

  // loading state //
  const [loading, setLoading] = useState(false);

  // useEffect use api call //
  useEffect(() => {
    if (!triggerGenerateVal) return;

    const controller = new AbortController(); // cleanup using //

    const fetchAIDataEffect = async () => {
      setLoading(true);

      try {
        const dataResponseGet = await generateProductContent(
          productNameInputVal,
          categoryVal,
          controller.signal
        );
        setProductData(dataResponseGet);
      } catch (error) {
        alert("AI call failed");
        console.log("Error", error);
      } finally {
        setLoading(false);
        setTriggerGenerateVal(false); // reset //
      }
    };

    fetchAIDataEffect(); // function call when refresh and first time cholbe //

    setProductInputVal(""); // input field black when data coming //
    setCategoryVal(""); // input field black when data coming //

    // Cleanup function //
    return () => {
      controller.abort(); // API cancel
      console.log("Cleanup Executed");
    };
  }, [triggerGenerateVal]);

  // btn submit function //
  const handleGenerate = async () => {
    if (!productNameInputVal || !categoryVal) {
      alert("please enter product name and category");
      return;
    }

    setLoading(true);

    setTriggerGenerateVal(true);
  };

  return (
    <div className="product-gen-main-sec">
      <div className="container">
        <h1>AI Product Card Generator</h1>

        <input
          type="text"
          placeholder="Enter Product Name"
          value={productNameInputVal}
          onChange={(event) => setProductInputVal(event.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Category Name"
          value={categoryVal}
          onChange={(event) => setCategoryVal(event.target.value)}
        />

        <div className="product-btn-div">
          <button type="button" onClick={handleGenerate}>
            {loading ? "Generating..." : "Generate Details"}
          </button>
        </div>

        {productData && <ProductCard productDataProps={productData} />}
      </div>
    </div>
  );
}
