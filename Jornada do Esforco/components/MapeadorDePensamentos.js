import { useState } from 'react';

const pensamentos = [
  {
    titulo: '“Depois eu faço”',
    significado: 'Negociação mental para empurrar a tarefa e sentir alívio rápido.',
    resposta: '“Se vai ser inevitável, melhor aliviar agora que depois.”',
    microAcao: 'Ritual dos 2 minutos.'
  },
  {
    titulo: '“Não estou no clima”',
    significado: 'Esperar motivação para começar — mas ela raramente vem para tarefas chatas.',
    resposta: '“Meu clima muda depois que eu começo.”',
    microAcao: 'Colocar música ou estímulo agradável e começar já.'
  },
  {
    titulo: '“Vai demorar muito”',
    significado: 'Inflar mentalmente o tamanho da tarefa para justificar a fuga.',
    resposta: '“Não preciso fazer tudo agora, só o primeiro pedaço.”',
    microAcao: 'Fragmentar em blocos de 5–10 minutos.'
  },
  {
    titulo: '“Não vale a pena”',
    significado: 'Focar apenas no esforço, esquecendo do alívio e benefício que virão depois.',
    resposta: '“Vale a pena se me der mais paz depois.”',
    microAcao: 'Visualizar como vai se sentir ao terminar.'
  },
  {
    titulo: '“Agora o mais importante é o trabalho”',
    significado: 'Usar o trabalho como desculpa “nobre” para adiar outras áreas, criando desequilíbrio.',
    resposta: '“Posso cuidar disso em 10 minutos sem atrapalhar o trabalho.”',
    microAcao: 'Fazer uma micro-tarefa doméstica ou social no intervalo.'
  }
];

export default function MapeadorDePensamentos() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="interactive-accordion">
      <p>Selecione um pensamento automático para ver as estratégias para combatê-lo:</p>
      <div className="accordion-list">
        {pensamentos.map((p, index) => (
          <button 
            key={index} 
            className={activeIndex === index ? 'accordion-button active' : 'accordion-button'} 
            onClick={() => setActiveIndex(index)}>
            {p.titulo}
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div className="accordion-panel">
          <p><strong>O que significa:</strong> {pensamentos[activeIndex].significado}</p>
          <div>
            <h3>Resposta Prática</h3>
            <p>{pensamentos[activeIndex].resposta}</p>
          </div>
          <div>
            <h3>Micro-Ação</h3>
            <p>{pensamentos[activeIndex].microAcao}</p>
          </div>
        </div>
      )}
    </div>
  );
}