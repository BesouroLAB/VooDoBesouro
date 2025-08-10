import { useState, useEffect, useRef } from 'react';

export default function AnalistaVirtual() {
  const [messages, setMessages] = useState([
    { text: 'Olá! Pergunte-me qualquer coisa sobre o conteúdo deste guia.', isUser: false }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = { text: inputValue, isUser: true };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: inputValue }),
      });

      const data = await response.json();
      const aiMessage = { text: data.answer, isUser: false };
      setMessages(prev => [...prev, aiMessage]);

    } catch (error) {
      console.error('Erro ao buscar resposta da IA:', error);
      const errorMessage = { text: 'Desculpe, ocorreu um erro. Tente novamente.', isUser: false };
      setMessages(prev => [...prev, errorMessage]);
    }

    setIsLoading(false);
  };

  return (
    <div className="chat-container">
      <div className="message-list">
        {messages.map((msg, index) => (
          <div key={index} className={msg.isUser ? "message user" : "message ai"}>
            <div className="message-bubble">{msg.text}</div>
          </div>
        ))}
        {isLoading && <div className="message ai"><div className="message-bubble">...</div></div>}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={handleSendMessage} className="chat-form">
        <input 
          type="text" 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)}
          className="form-input chat-input"
          placeholder="Digite sua pergunta..."
          disabled={isLoading}
        />
        <button type="submit" className="button primary chat-button" disabled={isLoading}>Enviar</button>
      </form>
    </div>
  );
}