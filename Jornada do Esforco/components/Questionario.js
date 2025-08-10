
import { useState } from 'react';

export default function Questionario() {
  const [answers, setAnswers] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAnswers(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Respostas do Questionário:', answers);
    alert('Respostas salvas! (Verifique o console do navegador por enquanto)');
  };

  return (
    <form onSubmit={handleSubmit} className="interactive-form">
      <fieldset className="form-fieldset">
        <legend className="form-legend">Bloco 1 – Reconhecendo o padrão</legend>
        <label className="form-label" htmlFor="areasDificuldade">Em quais áreas da sua vida você mais sente dificuldade de se esforçar?</label>
        <textarea id="areasDificuldade" name="areasDificuldade" onChange={handleChange} className="form-textarea"></textarea>
        
        <label className="form-label" htmlFor="oQueFaz">O que você costuma fazer quando percebe que precisa se esforçar?</label>
        <textarea id="oQueFaz" name="oQueFaz" onChange={handleChange} className="form-textarea"></textarea>

        <label className="form-label" htmlFor="escalaEvitacao">Em uma escala de 0 a 10, quanto você sente que evita esforço hoje?</label>
        <input type="number" id="escalaEvitacao" name="escalaEvitacao" min="0" max="10" onChange={handleChange} className="form-input" />
      </fieldset>

      <fieldset className="form-fieldset">
        <legend className="form-legend">Bloco 2 – Gatilhos e contextos</legend>
        <label className="form-label" htmlFor="tiposTarefa">Quais tipos de tarefa ou situação mais despertam sua vontade de evitar?</label>
        <textarea id="tiposTarefa" name="tiposTarefa" onChange={handleChange} className="form-textarea"></textarea>

        <label className="form-label" htmlFor="horariosDias">Há horários ou dias em que isso é mais forte?</label>
        <textarea id="horariosDias" name="horariosDias" onChange={handleChange} className="form-textarea"></textarea>

        <label className="form-label" htmlFor="contextoPiora">O que normalmente está acontecendo na sua vida quando esse padrão piora?</label>
        <textarea id="contextoPiora" name="contextoPiora" onChange={handleChange} className="form-textarea"></textarea>
      </fieldset>

      <fieldset className="form-fieldset">
        <legend className="form-legend">Bloco 3 – Pensamentos automáticos</legend>
        <label className="form-label" htmlFor="justificativas">O que você costuma pensar para justificar não começar algo?</label>
        <textarea id="justificativas" name="justificativas" onChange={handleChange} className="form-textarea"></textarea>

        <label className="form-label">Você percebe medo de errar ou medo de acertar por trás dessa recusa?</label>
        <div className="form-radio-group">
          <label><input type="radio" name="medoErrarAcertar" value="sim" onChange={handleChange} /> Sim</label>
          <label><input type="radio" name="medoErrarAcertar" value="nao" onChange={handleChange} /> Não</label>
          <label><input type="radio" name="medoErrarAcertar" value="as_vezes" onChange={handleChange} /> Às vezes</label>
        </div>
      </fieldset>

      <fieldset className="form-fieldset">
        <legend className="form-legend">Bloco 4 – O gozo imediato</legend>
        <label className="form-label" htmlFor="fugaParaOnde">Quando você evita esforço, para onde vai?</label>
        <textarea id="fugaParaOnde" name="fugaParaOnde" onChange={handleChange} className="form-textarea"></textarea>

        <label className="form-label">O que você sente imediatamente depois de escolher o atalho?</label>
        <div className="form-radio-group">
          <label><input type="radio" name="sentimentoImediato" value="alivio" onChange={handleChange} /> Alívio</label>
          <label><input type="radio" name="sentimentoImediato" value="culpa" onChange={handleChange} /> Culpa</label>
          <label><input type="radio" name="sentimentoImediato" value="indiferenca" onChange={handleChange} /> Indiferença</label>
        </div>
      </fieldset>

      <fieldset className="form-fieldset">
        <legend className="form-legend">Bloco 5 – Relação com a frustração</legend>
        <label className="form-label" htmlFor="reacaoDemora">Como você reage quando algo demora mais que o esperado?</label>
        <textarea id="reacaoDemora" name="reacaoDemora" onChange={handleChange} className="form-textarea"></textarea>

        <label className="form-label">Você se considera paciente com processos longos?</label>
        <div className="form-radio-group">
          <label><input type="radio" name="consideraPaciente" value="sim" onChange={handleChange} /> Sim</label>
          <label><input type="radio" name="consideraPaciente" value="nao" onChange={handleChange} /> Não</label>
          <label><input type="radio" name="consideraPaciente" value="depende" onChange={handleChange} /> Depende</label>
        </div>

        <label className="form-label" htmlFor="experienciasPositivas">Já houve experiências em que o esforço valeu a pena? Quais?</label>
        <textarea id="experienciasPositivas" name="experienciasPositivas" onChange={handleChange} className="form-textarea"></textarea>
      </fieldset>

      <fieldset className="form-fieldset">
        <legend className="form-legend">Bloco 6 – Desejo e sentido</legend>
        <label className="form-label" htmlFor="objetivoMudanca">Qual objetivo ou mudança faria você topar se esforçar mais?</label>
        <textarea id="objetivoMudanca" name="objetivoMudanca" onChange={handleChange} className="form-textarea"></textarea>

        <label className="form-label" htmlFor="pessoaGostariaSer">Que tipo de pessoa você gostaria de se tornar se conseguisse lidar melhor com esforço?</label>
        <textarea id="pessoaGostariaSer" name="pessoaGostariaSer" onChange={handleChange} className="form-textarea"></textarea>

        <label className="form-label" htmlFor="temorPerda">O que você teme perder se entrar nesse novo padrão?</label>
        <textarea id="temorPerda" name="temorPerda" onChange={handleChange} className="form-textarea"></textarea>
      </fieldset>

      <button type="submit" className="button primary">Salvar Respostas</button>
    </form>
  );
}
