import React from "react";

const Header = () => {
  return (
    <header style={styles.header}>
      <h1>Header</h1>
      <nav>
        <a href="/">Home</a> | <a href="/login">Login</a>
      </nav>
    </header>
  );
};

const styles = {
  header: {
    backgroundColor: "#007bff",
    color: "white",
    padding: "15px",
    textAlign: "center",
  },
};

export default Header;