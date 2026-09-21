import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import About from "./pages/About";
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import DoctorDetails from "./pages/DoctorDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyAppointments from "./pages/MyAppointments";
import Profile from "./pages/Profile";

import Dashboard from "./admin/Dashboard";
import ManageDoctors from "./admin/ManageDoctors";
import ManageAppointments from "./admin/ManageAppointments";

import PrivateRoute from "./routes/PrivateRoute";
import AdminRoute from "./routes/AdminRoute";

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main>
        <Routes>
          {/* Public Routes */}

          <Route path="/" element={<Home />} />

          <Route path="/doctors" element={<Doctors />} />

          <Route path="/doctors/:id" element={<DoctorDetails />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />
          <Route path="/about" element={<About />} />

          {/* Patient Protected Routes */}

          <Route element={<PrivateRoute />}>
            <Route path="/my-appointments" element={<MyAppointments />} />

            <Route path="/profile" element={<Profile />} />
          </Route>

          {/* Admin Protected Routes */}

          <Route element={<AdminRoute />}>
            <Route path="/admin/dashboard" element={<Dashboard />} />

            <Route path="/admin/doctors" element={<ManageDoctors />} />

            <Route
              path="/admin/appointments"
              element={<ManageAppointments />}
            />
          </Route>
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;
