import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa"; 
import './styles.css'

function Accordion({ items }) {
   const [activeIndex, setActiveIndex] = useState(null);

  // Handle empty or invalid input
  if (!Array.isArray(items) || items.length === 0) {
    return <p>No items available</p>;
  }

  const handleToggle = (index) => {
    setActiveIndex((prevIndex) =>
      prevIndex === index ? null : index
    );
  };

  return (
    <div className="accordion">
      {items.map((item, index) => (
        <div key={index} className="accordion-item">
          <button
            onClick={() => handleToggle(index)}
            className="accordion-title"
          >
            {item.title}
            <span>
              {activeIndex === index ? "−" : "+"}
            </span>
          </button>

          {activeIndex === index && (
            <div className="accordion-content">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}



export default Accordion;