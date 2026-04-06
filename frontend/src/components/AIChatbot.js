'use client';
import { useState } from 'react';
import api from '@/services/api';

export default function AIChatbot() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversation, setConversation] = useState([]);

  const handleChat = async (e) => {
    e.preventDefault();
    if (!query) return;

    const userEntry = { role: 'user', text: query };
    setConversation((prev) => [...prev, userEntry]);
    setQuery('');
    setLoading(true);

    try {
      const res = await api.post('/ai/chat', { message: userEntry.text });
      setConversation((prev) => [...prev, { role: 'ai', text: res.data.data }]);
    } catch (err) {
      setConversation((prev) => [...prev, { role: 'ai', text: 'Error connecting to AI service.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card chat-card" style={{ marginBottom: '1.5rem' }}>
      <h3 className="card-title" style={{ color: 'var(--primary)' }}>💬 Ask FinAI Assistant</h3>
      
      <div className="chat-window" style={{ maxHeight: '250px', overflowY: 'auto', marginBottom: '1rem', minHeight: '150px' }}>
        {conversation.length === 0 && !loading && (
           <p className="text-muted" style={{ textAlign: 'center', marginTop: '2rem' }}>How can I help you today?</p>
        )}
        {conversation.map((msg, idx) => (
          <div key={idx} style={{ 
            textAlign: msg.role === 'user' ? 'right' : 'left', 
            margin: '0.5rem 0',
          }}>
            <span style={{ 
              display: 'inline-block',
              padding: '0.625rem 1rem', 
              borderRadius: '1rem',
              backgroundColor: msg.role === 'user' ? 'var(--primary)' : 'var(--bg-color)',
              color: msg.role === 'user' ? 'white' : 'var(--text-dark)',
              border: msg.role === 'ai' ? '1px solid var(--border)' : 'none',
              maxWidth: '85%',
              wordBreak: 'break-word'
            }}>
              {msg.text}
            </span>
          </div>
        ))}
        {loading && <p className="text-muted" style={{fontSize:'0.8rem', marginLeft: '0.5rem'}}>FinAI is typing...</p>}
      </div>

      <form className="form-row" onSubmit={handleChat}>
        <div className="form-group" style={{ flex: 1, margin: 0 }}>
          <input 
            type="text" 
            placeholder="Ask 'Where am I overspending?'" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={loading}
            style={{ borderRadius: '2rem', padding: '0.75rem 1.25rem' }}
          />
        </div>
        <button type="submit" disabled={loading} className="btn-primary" style={{ padding: '0.75rem 1.5rem', borderRadius: '2rem' }}>
          Send
        </button>
      </form>
    </div>
  );
}
