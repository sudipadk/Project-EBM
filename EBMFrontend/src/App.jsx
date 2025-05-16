import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Testing from './pages/Testing';
import HomePage from './pages/User/HomePage';
import Login from './pages/Login'
import SignUp from './pages/SignUp';
import NotFound from './pages/NotFound';
import DashboardPage from './pages/Organization/DashboardPage';
import ProfilePage from './pages/Organization/ProfilePage';
import CompanyProfileView from './pages/Organization/CompanyProfileView';
import AddEvent from './features/User/Event/AddEvent';
import EventList from './features/User/Event/EventList';
import EventDetails from './features/User/Event/EventDetails';

function App() {
  return (
    <div>

      <ToastContainer
        position="top-right"
        autoClose={5000} // 5 seconds
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />


      <BrowserRouter>
        <Routes>

          {/* USER ///MODIFY LATER WITH NAVBARS AND STUFF WRAPPING MAYBE*/}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/add-event" element={<AddEvent/>} />
          <Route path="/events" element={<EventList/>} />
          <Route path="/eventList" element={<EventDetails />} />
          
          <Route path="/test" element={<Testing />} />

          {/* ORGANIZATION */}
          <Route path="/org" element={<DashboardPage />} />
          <Route path="/orgprofile" element={<ProfilePage />} />
          <Route path="/cmpprofile" element={<CompanyProfileView />} />
          <Route path="/org/add-event" element={<AddEvent/>} />
          {/* NOT FOUND */}
          <Route path="*" element={<NotFound />} />

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;