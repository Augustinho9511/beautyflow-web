import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); 
    
    console.log("Enviando dados para a nuvem...");

    try {
      const resposta = await fetch('https://beautyflow-64uo.onrender.com/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ login: email, senha: senha }) 
      });

      if (resposta.ok) {
        const dados = await resposta.json();
        console.log("Sucesso! O Token recebido foi:", dados.token);
        localStorage.setItem("token", dados.token);
        alert("Login feito com sucesso! 🎉");
        navigate("/dashboard");
      } else {
        alert("E-mail ou senha incorretos! ❌");
      }
      
    } catch (erro) {
      console.error("Erro ao conectar com a API:", erro);
      alert("Erro de conexão. O servidor pode estar dormindo ou bloqueando a chamada.");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow" style={{ width: '100%', maxWidth: '400px' }}>
        <h2 className="text-center mb-4">💅 BeautyFlow</h2>
        
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">E-mail</label>
            <input 
              type="email" 
              className="form-control" 
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          
          <div className="mb-4">
            <label className="form-label">Senha</label>
            <input 
              type="password" 
              className="form-control" 
              placeholder="Sua senha secreta"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required 
            />
          </div>
          
          <button type="submit" className="btn btn-dark w-100">
            Entrar no Sistema
          </button>
        </form>
        
      </div>
    </div>
  );
}

export default Login;