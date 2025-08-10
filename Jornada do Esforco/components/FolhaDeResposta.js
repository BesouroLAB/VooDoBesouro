import React from 'react';

const tableData = [
  {
    situacao: 'Tarefa doméstica chata',
    pensamento: '“Depois eu faço”',
    resposta: '“Se vai ser inevitável, melhor agora”',
    microAcao: 'Ritual dos 2 minutos'
  },
  {
    situacao: 'Organização social (mensagem, ligação)',
    pensamento: '“Não estou no clima”',
    resposta: '“Meu clima muda depois que começo”',
    microAcao: 'Escrever só 2 linhas'
  },
  {
    situacao: 'Arrumar espaço',
    pensamento: '“Vai demorar muito”',
    resposta: '“Só o primeiro pedaço”',
    microAcao: 'Bloco de 5 minutos'
  },
  {
    situacao: 'Resolver pendência pessoal',
    pensamento: '“Não vale a pena”',
    resposta: '“Vai me dar paz depois”',
    microAcao: 'Visualizar o resultado'
  },
  {
    situacao: 'Dividir tempo entre áreas',
    pensamento: '“Agora o mais importante é o trabalho”',
    resposta: '“10 minutos não vão atrapalhar”',
    microAcao: 'Micro-tarefa paralela'
  }
];

export default function FolhaDeResposta() {
  return (
    <div>
      <p>Use esta tabela como um guia de consulta rápida para reconhecer um pensamento automático e agir imediatamente.</p>
      <br />
      <table className="interactive-table">
        <thead>
          <tr>
            <th>Situação</th>
            <th>Pensamento Automático</th>
            <th>Resposta Prática</th>
            <th>Micro-Ação</th>
          </tr>
        </thead>
        <tbody>
          {tableData.map((row, index) => (
            <tr key={index}>
              <td>{row.situacao}</td>
              <td>{row.pensamento}</td>
              <td>{row.resposta}</td>
              <td>{row.microAcao}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}