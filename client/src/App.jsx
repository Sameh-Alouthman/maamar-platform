import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import ProviderDashPage from "./pages/dashBoard/ProviderDashPage";
import AdminDashPage from "./pages/dashBoard/AdminDashPage";
import Login from "./pages/Login/Login";
import Register from "./pages/Login/Register";
import ForgotPassword from "./pages/Login/ForgotPassword";
import ResetPassword from "./pages/Login/ResetPassword";
import AboutUsPage from "./pages/AboutUs";
import ApartmentDetails from "./pages/properties/propDitPage";
import Properties from "./pages/properties/properties";
import Services from "./pages/services";
import ProfilePage from "./pages/Profile";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SellerDashboard from "./pages/dashBoard/salerDashBoard/salesDashPage";
import CreatePropertyForm from "./pages/dashBoard/salerDashBoard/CreatePropertyForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/ProviderDashPage" element={<ProviderDashPage />} />
        <Route path="/AdminDashPage" element={<AdminDashPage />} />
        <Route path="/salesDashPage" element={<SellerDashboard />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/propdetails/:id" element={<ApartmentDetails />} />
        <Route path="/services" element={<Services />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/create-property" element={<CreatePropertyForm />} />
      </Routes>
      <ToastContainer rtl autoClose={3000} />
    </BrowserRouter>
  );
}

export default App;
