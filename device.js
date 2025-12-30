import { useState } from "react";
import "./design.css";


export default function Device({ name, price, image, handleBuy }) {
  const [count, setCount] = useState(1);

  // Convert price to number (fixes your issue)
  const numericPrice = parseFloat(price);
 

  const cardStyle = {
    border: "2px solid black",
    borderRadius: "12px",
    boxShadow: "5px 5px 15px rgba(0,0,0,0.2)",
    textAlign: "center",
    height: "420px",
    width: "280px",
    padding: "20px",
    background: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "center",
  };

  const imgStyle = {
    height: "200px",
    width: "auto",
    objectFit: "contain",
    marginBottom: "10px",
  };

  return (
    <div style={cardStyle}>
      <img style={imgStyle} src={image} alt={name} />
      <h2>{name}</h2>

      {/* Show the unit price */}
      <h3>${numericPrice}</h3>

   

      {/* BUY BUTTON */}
      <button className="buy-button"
        onClick={() =>
          handleBuy({
            name,
            image,
            count,
            // FIXED: correct total price ALWAYS sent
            price: numericPrice * count,
          })
        }
      >
        Buy Device
      </button>
      
    </div>
  );
}
