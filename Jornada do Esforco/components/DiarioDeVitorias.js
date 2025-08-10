import { useState, useEffect } from 'react';

export default function DiarioDeVitorias() {
  const [entries, setEntries] = useState([]);
  const [task, setTask] = useState('');
  const [time, setTime] = useState('');
  const [feeling, setFeeling] = useState('');

  useEffect(() => {
    try {
      const savedEntries = localStorage.getItem('diarioEntries');
      if (savedEntries) {
        setEntries(JSON.parse(savedEntries));
      }
    } catch (e) {
      console.error("Failed to parse entries from localStorage", e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('diarioEntries', JSON.stringify(entries));
    } catch (e) {
      console.error("Failed to save entries to localStorage", e);
    }
  }, [entries]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task || !time || !feeling) {
      alert('Por favor, preencha todos os campos.');
      return;
    }
    const newEntry = { id: Date.now(), task, time, feeling, date: new Date().toLocaleDateString('pt-BR') };
    setEntries([newEntry, ...entries]);
    setTask('');
    setTime('');
    setFeeling('');
  };

  const handleDelete = (id) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };

  return (
    <div>
      <p>Registre suas pequenas vitórias para reforçar a associação entre esforço e bem-estar.</p>
      <br />
      <form onSubmit={handleSubmit} className="diary-form">
        <input type="text" value={task} onChange={e => setTask(e.target.value)} placeholder="Nome da tarefa" className="form-input" />
        <input type="text" value={time} onChange={e => setTime(e.target.value)} placeholder="Tempo gasto (ex: 8 min)" className="form-input" />
        <input type="text" value={feeling} onChange={e => setFeeling(e.target.value)} placeholder="Sentimento depois" className="form-input" />
        <button type="submit" className="button success">Adicionar Vitória</button>
      </form>

      <h3>Suas Vitórias Recentes</h3>
      <ul className="diary-list">
        {entries.length > 0 ? entries.map(entry => (
          <li key={entry.id} className="diary-item">
            <div className="diary-item-content">
              <strong>{entry.task}</strong> ({entry.time}) - <em>{entry.feeling}</em>
              <br />
              <small>{entry.date}</small>
            </div>
            <button onClick={() => handleDelete(entry.id)} className="diary-delete-button" title="Excluir">×</button>
          </li>
        )) : <p>Nenhuma vitória registrada ainda.</p>}
      </ul>
    </div>
  );
}