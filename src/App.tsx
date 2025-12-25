import "./App.css";
import { Route, Routes } from "react-router";
import DashboardPage from "./pages/DashboardPage";
import SingleProductDetail from "./pages/SingleProductDetail";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/products/:id" element={<SingleProductDetail />} />
      </Routes>
    </>
  );
}

export default App;
