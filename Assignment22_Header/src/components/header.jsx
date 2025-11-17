import React from "react";

function Header() {
  return (
    <div style={{color:"white", backgroundColor: "orange", padding: "20px",textAlign:"center" }}>
      <nav style={{ color:"green",display: "flex", justifyContent: "center",gap: "20px" }}>
        <p>Home</p>
        <p>About Us</p>
        <p>Product</p>
        <p>Feedback</p>
      </nav>
    </div>
  );
}

export default Header;