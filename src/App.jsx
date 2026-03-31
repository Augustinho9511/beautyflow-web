import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import { AgendaOs } from "./components/AgendaOs";
import PrivateRoute from './components/PrivateRoute';
import Sidebar from './components/Sidebar';

function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', backgroundColor: '#0a0f1d', minHeight: '100vh' }}>
        
        <Sidebar />
        
        <div style={{ flex: 1, overflowY: 'auto' }}>
          <Routes>
            <Route path="/" element={<Login />} />
            
            <Route 
              path="/dashboard" 
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              } 
            />

            <Route 
              path="/agenda" 
              element={
                <PrivateRoute>
                  <AgendaOs />
                </PrivateRoute>
              } 
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;