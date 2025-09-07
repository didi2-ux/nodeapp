import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import DataUpload from './pages/DataUpload';
import DataCleaningAndFiltering from './pages/DataCleaningAndFiltering';
// ...


import './App.css'; 


function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/upload" element={<DataUpload />} />
            <Route path="/clean" element={<DataCleaningAndFiltering />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
