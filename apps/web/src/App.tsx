import { Header }  from "./components/Header";
import { Sidebar }  from "./components/Sidebar";
import "./App.css";
import { Routes, Route } from "react-router";
import DashboardPage from "./pages/DashboardPage";
import ProductsPage from "./pages/ProductsPage";
import CategoriesPage from "./pages/CategoriesPage";

function App() {
  return (
    <div>
      <Header title="StockPilot Dashboard" />

      <div className="layout">
        <Sidebar />

        <main>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
