import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Testing from './pages/Testing';
import HomePage from './pages/User/HomePage';
import Login from './pages/Login'
import SignUp from './pages/SignUp';
import NotFound from './pages/NotFound';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>

          {/* USER ///MODIFY LATER WITH NAVBARS AND STUFF WRAPPING MAYBE*/}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/test" element={<Testing />} />

          {/* ORGANIZATION */}
          {/* <Route path="/org" element={<DashboardPage />} />
          <Route path="/orgprofile" element={<ProfilePage />} />
          <Route path="/cmpprofile" element={<CompanyProfileView />} /> */}

          {/* NOT FOUND */}
          <Route path="*" element={<NotFound />} />

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
