import { BrowserRouter, Route, Routes } from 'react-router-dom';
// import Testing from './pages/Testing';

function App() {
  return <div>
            <BrowserRouter>
              <Routes>
                  <Route path="/test" element={<Testing />}/>
              </Routes>
            </BrowserRouter>
    </div>
}

export default App;
