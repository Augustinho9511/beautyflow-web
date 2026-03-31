import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const sidebarStyle = {
    width: '260px',
    minHeight: '100vh',
    background: 'rgba(255, 255, 255, 0.02)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderRight: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '30px 20px',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif'
  };

  const getLinkStyle = (path) => {
    const isActive = location.pathname === path;
    return {
      display: 'flex',
      alignItems: 'center',
      padding: '12px 16px',
      color: isActive ? '#00f2fe' : '#94a3b8',
      textDecoration: 'none',
      borderRadius: '12px',
      marginBottom: '12px',
      background: isActive ? 'rgba(0, 242, 254, 0.1)' : 'transparent',
      boxShadow: isActive ? '0 0 15px rgba(0, 242, 254, 0.15)' : 'none',
      border: isActive ? '1px solid rgba(0, 242, 254, 0.3)' : '1px solid transparent',
      transition: 'all 0.3s ease',
      fontWeight: isActive ? 'bold' : 'normal',
      fontSize: '15px'
    };
  };

  if (location.pathname === '/') return null;

  return (
    <div style={sidebarStyle}>
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h4 style={{ color: '#00f2fe', textShadow: '0 0 10px rgba(0, 242, 254, 0.5)', margin: 0 }}>
          <i className="bi bi-stars me-2"></i> B_OS
        </h4>
        <small style={{ color: '#64748b', fontSize: '11px', letterSpacing: '2px' }}>BEAUTYFLOW</small>
      </div>

      <nav style={{ flex: 1 }}>
        <Link to="/dashboard" style={getLinkStyle('/dashboard')}>
          <i className="bi bi-grid-1x2-fill me-3" style={{ fontSize: '1.2rem' }}></i> 
          Dashboard
        </Link>
        <Link to="/agenda" style={getLinkStyle('/agenda')}>
          <i className="bi bi-calendar-event-fill me-3" style={{ fontSize: '1.2rem' }}></i> 
          Agenda_OS
        </Link>
      </nav>

      <button 
        onClick={handleLogout} 
        style={{
          background: 'transparent',
          border: '1px solid rgba(255, 8, 68, 0.5)',
          color: '#ff0844',
          padding: '12px',
          borderRadius: '12px',
          boxShadow: '0 0 10px rgba(255, 8, 68, 0.1)',
          transition: '0.3s',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
        onMouseOver={(e) => e.target.style.background = 'rgba(255, 8, 68, 0.1)'}
        onMouseOut={(e) => e.target.style.background = 'transparent'}
      >
        <i className="bi bi-power me-2"></i> SAIR
      </button>
    </div>
  );
}