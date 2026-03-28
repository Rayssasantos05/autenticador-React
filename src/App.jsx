import React, { useState } from 'react';
import initialUsers from './users.json';

export default function App() {
  const [users, setUsers] = useState(initialUsers);
  const [busca, setBusca] = useState("");

  // Usuário logado (teste)
  const [usuarioLogado] = useState({
    nome: "Admin Teste",
    nivelAcesso: 1
  });

  // Alterar nível de acesso
  const alterarNivel = (id, novoNivel) => {
    if (usuarioLogado.nivelAcesso !== 1) {
      alert("Acesso Negado: Apenas Nível 1 pode alterar permissões!");
      return;
    }

    const novosUsuarios = users.map(user => {
      if (user.id === id) {
        return { ...user, nivelAcesso: parseInt(novoNivel) };
      }
      return user;
    });

    setUsers(novosUsuarios);

    alert("Nível de acesso alterado com sucesso!");
  };

  // Filtro de busca
  const usuariosFiltrados = users.filter(user =>
    user.nome.toLowerCase().includes(busca.toLowerCase()) ||
    user.email.toLowerCase().includes(busca.toLowerCase()) ||
    user.cargo.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Sistema de Controle de Acesso</h1>

      {/* DADOS DA ALUNA */}
      <p style={{ background: "#f9f9f9", padding: "10px", borderRadius: "8px" }}>
        <strong>Aluna:</strong> Rayssa Santos <br />
        <strong>Período:</strong> 4º Semestre <br />
        <strong>Curso:</strong> Análise e Desenvolvimento de Sistemas
      </p>

      <p>
        Logado como: <strong>{usuarioLogado.nome}</strong> (Nível: {usuarioLogado.nivelAcesso})
      </p>

      <hr />

      {/* CAMPO DE BUSCA */}
      <input
        type="text"
        placeholder="Buscar usuário..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        style={{
          padding: '8px',
          width: '100%',
          marginTop: '10px',
          borderRadius: '5px'
        }}
      />

      {/* TABELA */}
      <table
        border="1"
        cellPadding="10"
        style={{
          width: '100%',
          textAlign: 'left',
          marginTop: '20px',
          borderCollapse: 'collapse'
        }}
      >
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th>Nome</th>
            <th>Email</th>
            <th>Cargo</th>
            <th>Nível</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {usuariosFiltrados.map(user => (
            <tr
              key={user.id}
              style={{
                backgroundColor:
                  user.nivelAcesso === 1 ? '#ffcccc' :
                  user.nivelAcesso === 2 ? '#cce5ff' :
                  '#ccffcc'
              }}
            >
              <td>{user.nome}</td>
              <td>{user.email}</td>
              <td>{user.cargo}</td>

              <td>
                <strong>Nível {user.nivelAcesso}</strong>
              </td>

              <td>
                <select
                  value={user.nivelAcesso}
                  disabled={usuarioLogado.nivelAcesso !== 1}
                  onChange={(e) => alterarNivel(user.id, e.target.value)}
                  style={{
                    padding: '5px',
                    borderRadius: '4px',
                    cursor: usuarioLogado.nivelAcesso === 1 ? 'pointer' : 'not-allowed'
                  }}
                >
                  <option value="1">Crítico (Admin)</option>
                  <option value="2">Intermediário</option>
                  <option value="3">Comum</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}