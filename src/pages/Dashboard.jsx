import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const dadosGrafico = [
  { nome: 'Jan', lucros: 4000, despesas: 2400 },
  { nome: 'Fev', lucros: 3000, despesas: 1398 },
  { nome: 'Mar', lucros: 2000, despesas: 9800 },
  { nome: 'Abr', lucros: 2780, despesas: 3908 },
  { nome: 'Mai', lucros: 1890, despesas: 4800 },
  { nome: 'Jun', lucros: 2390, despesas: 3800 },
];

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const temaEscuro = {
    backgroundColor: '#0a0f1d',
    minHeight: '100vh',
    color: '#e2e8f0',
    padding: '30px',
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif'
  };

  const cardVidro = {
    background: 'rgba(255, 255, 255, 0.03)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '16px',
    boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
    padding: '20px',
    height: '100%'
  };

  return (
    <div style={temaEscuro}>
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-5">
          <h2 style={{ color: '#00f2fe', textShadow: '0 0 10px rgba(0, 242, 254, 0.5)' }}>
            <i className="bi bi-bar-chart-fill me-2"></i> BEAUTYFLOW_OS
          </h2>
          <button 
            onClick={handleLogout} 
            style={{
              background: 'transparent',
              border: '1px solid #ff0844',
              color: '#ff0844',
              padding: '8px 20px',
              borderRadius: '8px',
              boxShadow: '0 0 10px rgba(255, 8, 68, 0.2)',
              transition: '0.3s'
            }}
            onMouseOver={(e) => e.target.style.background = 'rgba(255, 8, 68, 0.1)'}
            onMouseOut={(e) => e.target.style.background = 'transparent'}
          >
            ⏻ SAIR
          </button>
        </div>

        <div className="row mb-4 g-4">
          <div className="col-md-3">
            <div style={{...cardVidro, borderTop: '3px solid #00f2fe'}}>
              <h6 style={{ color: '#94a3b8' }}>LUCRO DO MÊS</h6>
              <h3 style={{ color: '#00f2fe', margin: '10px 0' }}>R$ 8.500,00</h3>
              <small style={{ color: '#10b981' }}>↗ +12% vs último mês</small>
            </div>
          </div>
          <div className="col-md-3">
            <div style={{...cardVidro, borderTop: '3px solid #ff0844'}}>
              <h6 style={{ color: '#94a3b8' }}>DESPESAS</h6>
              <h3 style={{ color: '#ff0844', margin: '10px 0' }}>R$ 3.200,00</h3>
              <small style={{ color: '#ef4444' }}>↘ -5% vs último mês</small>
            </div>
          </div>
          <div className="col-md-3">
            <div style={{...cardVidro, borderTop: '3px solid #8b5cf6'}}>
              <h6 style={{ color: '#94a3b8' }}>NOVOS CLIENTES</h6>
              <h3 style={{ color: '#8b5cf6', margin: '10px 0' }}>42</h3>
              <small style={{ color: '#94a3b8' }}>Registros recentes</small>
            </div>
          </div>
          <div className="col-md-3">
            <div style={{...cardVidro, borderTop: '3px solid #f59e0b'}}>
              <h6 style={{ color: '#94a3b8' }}>AGENDAMENTOS</h6>
              <h3 style={{ color: '#f59e0b', margin: '10px 0' }}>156</h3>
              <small style={{ color: '#94a3b8' }}>Este mês</small>
            </div>
          </div>
        </div>

        <div style={cardVidro}>
          <h5 style={{ color: '#e2e8f0', marginBottom: '20px' }}>DESEMPENHO FINANCEIRO (ÚLTIMOS 6 MESES)</h5>
          
          <div style={{ width: '100%', height: '350px', minHeight: '350px', display: 'block' }}>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={dadosGrafico} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="nome" stroke="#64748b" tick={{fill: '#64748b'}} />
                <YAxis stroke="#64748b" tick={{fill: '#64748b'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid #334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }}/>
                <Line type="monotone" dataKey="lucros" name="Lucros" stroke="#00f2fe" strokeWidth={3} dot={{ r: 4, fill: '#0a0f1d', stroke: '#00f2fe', strokeWidth: 2 }} activeDot={{ r: 8, fill: '#00f2fe' }} />
                <Line type="monotone" dataKey="despesas" name="Despesas" stroke="#ff0844" strokeWidth={3} dot={{ r: 4, fill: '#0a0f1d', stroke: '#ff0844', strokeWidth: 2 }} activeDot={{ r: 8, fill: '#ff0844' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
        </div>
      </div>
    </div>
  );
}