import React from "react";
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast'
import LandingPages from "./pages/LandingPage/LandingPages";
import Signup from "./pages/Auth/Signup";
import Login from "./pages/Auth/Login";
import Dashboard from './pages/Dashboard/Dashboard';
import AllInvoices from "./pages/Invoices/AllInvoices";
import InvoiceDetails from "./pages/Invoices/InvoiceDetails";
import CreateInvoices from "./pages/Invoices/CreateInvoices";
import ProfilePage from "./pages/Profile/ProfilePage";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";


const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>

          {/* Public Routes  */}
          <Route path="/" element={<LandingPages />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          {/* protected Routes */}
          <Route path="/" element={<ProtectedRoute />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="invoices" element={<AllInvoices />} />
            <Route path="invoice/new" element={<CreateInvoices />} />
            <Route path="invoice/:id" element={<InvoiceDetails />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          {/* catch all routes */}
          <Route path="*" element={<Navigate to='/' replace />} />

        </Routes>
      </Router>

      <Toaster
        toastOptions={
          {
            className: "",
            style: {
              fontSize: "13px",
            },
          }
        }
      />

    </AuthProvider>
  );
};

export default App;
