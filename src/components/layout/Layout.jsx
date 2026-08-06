import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingButtons from "./FloatingButtons";

/**
 * Standard page Layout wrapper
 * @param {Object} props
 * @param {React.ReactNode} props.children
 */
const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <FloatingButtons />
      <Footer />
    </div>
  );
};

export default Layout;
