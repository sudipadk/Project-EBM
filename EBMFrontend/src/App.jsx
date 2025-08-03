import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./context/ProtectedRoute"; // 👈 Import your ProtectedRoute

// Public Pages
import HomePage from "./pages/User/HomePage";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import ChooseRole from "./pages/ChooseRole";
import NotFound from "./pages/NotFound";
import Unauthorized from "./pages/Unauthorized";

// User Features
import EventList from "./features/User/Event/EventList";
import EventDetails from "./features/User/Event/EventDetails";
// import AddEvent from "./features/User/Event/AddEvent";
import Search from "./features/User/Search/Search";
import ProfilePage from "./features/User/Profile/ProfilePage";
import EditProfilePage from "./features/User/Profile/EditProfilePage";
import EventCheckout from "./features/User/Event/EventCheckout";
import EventRegistrationSuccess from "./features/User/Event/EventRegistrationSuccess";

// Organization Pages
import DashboardPage from "./pages/Organization/DashboardPage";
// import ProfilePage from "./pages/Organization/ProfilePage";
import CompanyProfileView from "./pages/Organization/CompanyProfileView";
import PostEvent from "./features/Organization/Event/PostEvent";

// Admin Pages
import AdminLogin from "./pages/Admin/AdminLoginDetails";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import UserManagement from "./pages/Admin/UserManagement";
import ViewUserDetails from "./pages/Admin/ViewUserDetails";
import AdminChangePassword from "./pages/Admin/AdminChangePassword";
import VerifyCompany from "./pages/Admin/VerifyCompany";
import EventBookings from "./features/Organization/Event/EventBookings";
import EventEdit from "./features/Organization/Event/EventEdit";
import OrganizationProfile from "./features/Organization/OrganizationProfile";
import EventTicket from "./features/User/Event/EventTicket";



function App() {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* ✅ Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/choose-role" element={<ChooseRole />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/unauthorized" element={<Unauthorized />} />
            <Route path="/search" element={<Search />} />
            <Route path="/event/:id" element={<EventDetails />} />
            <Route path="/orgProfileCompletePage" element={<OrganizationProfile />} />

            {/* ✅ Protected User Routes */}
            <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
              <Route path="/userProfile" element={<ProfilePage />} />
              <Route path="/userProfile/edit" element={<EditProfilePage />} />
              <Route path="/events" element={<EventList />} />
              <Route path="/event-checkout/:id" element={<EventCheckout />} />
              <Route path="/event-registration-success" element={<EventRegistrationSuccess />} />
              <Route path="/event-ticket/:bookingId" element={<EventTicket />} />
            </Route>
              {/* Add more user-specific protected routes here */}

            {/* ✅ Protected Organization Routes */}

            <Route element={<ProtectedRoute allowedRoles={["company"]} />}>
              <Route path="/org/Dashboard" element={<DashboardPage />} />
              <Route path="/org/orgProfile" element={<CompanyProfileView />} />
              <Route path="/org/postEvent" element={<PostEvent />} />
              <Route path="/org/edit-event/:id" element={<EventEdit />} />
              <Route path="/company/events/:id/bookings" element={<EventBookings />} />
              {/* <Route path="/org/orgProfile" element={<ProfilePage />} /> */}
              {/* <Route path="/org/orgProfile" element={<Profile />} /> */}
              {/* <Route path="/events" element={<EventList />} /> */}
            </Route>


            {/* ✅ Protected Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/user-management" element={<UserManagement />} />
              <Route path="/admin/single-user-details" element={<ViewUserDetails />} />
              <Route path="/admin/allCompanies" element={<VerifyCompany />} />
              {/* <Route path="/admin/single-company-details" element={<AdminDashboard />} /> */}
              <Route path="/admin/changePassword" element={<AdminChangePassword />} />
            </Route>

            {/* ✅ 404 Not Found */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
