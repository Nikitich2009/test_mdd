import "./App.css";
import { Header } from "./components";
import { Navigate, Route, Routes } from "react-router-dom";
import { CategoryPage, ProductsPage } from "./pages";
import { CartSidebar } from "./components/cart";

function App() {
  return (
    <main>
      <Header />
      <Routes>
        <Route path="/" element={<CategoryPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:category" element={<ProductsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <CartSidebar />
    </main>
  );
}

export default App;
