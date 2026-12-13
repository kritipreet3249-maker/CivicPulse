import React, { useEffect, useRef, useState } from 'react';
import { Bot, MessageCircle, Send, X } from 'lucide-react';
import './SupportChatbot.css';

const STARTER_PROMPTS = [
  'How do I report an issue?',
  'How can I track my complaint?',
];

const SupportChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending, isOpen]);

  const sendMessage = async (event, prompt) => {
    if (event) event.preventDefault();
    const text = (prompt || input).trim();
    if (!text || isSending) return;

    const history = messages
      .filter((message) => message.role !== 'error')
      .slice(-12)
      .map(({ role, text: messageText }) => ({ role, text: messageText }));

    setMessages((current) => [...current, { role: 'user', text }]);
    setInput('');
    setError('');
    setIsSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history }),
      });
      const responseText = await response.text();
      let result = null;
      if (responseText.trim()) {
        try {
          result = JSON.parse(responseText);
        } catch {
          result = null;
        }
      }

      if (!response.ok) {
        const messageFromServer = typeof result?.error === 'string' ? result.error : '';
        if (messageFromServer) {
          throw new Error(messageFromServer);
        }
        if (response.status >= 500) {
          throw new Error('The support server is unavailable. Start the server from the server folder, then try again.');
        }
        throw new Error('The assistant could not respond. Please try again.');
      }
      if (typeof result?.reply !== 'string' || !result.reply.trim()) {
        throw new Error('The support server returned an empty response. Please try again.');
      }
      setMessages((current) => [...current, { role: 'model', text: result.reply }]);
    } catch (requestError) {
      const networkError = requestError instanceof TypeError;
      setError(networkError
        ? 'Could not connect to the support server. Start the server from the server folder, then try again.'
        : requestError.message || 'Could not connect to the assistant. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="support-chat">
      {isOpen && (
        <section className="support-chat__panel" aria-label="CivicPulse Support Assistant">
          <header className="support-chat__header">
            <div className="support-chat__avatar"><Bot size={19} /></div>
            <div className="support-chat__heading">
              <strong>CivicPulse Assistant</strong>
              <span>Here to help with the portal</span>
            </div>
            <button
              type="button"
              className="support-chat__close"
              aria-label="Close chat"
              onClick={() => setIsOpen(false)}
            >
              <X size={18} />
            </button>
          </header>

          <div className="support-chat__messages" aria-live="polite">
            {messages.length === 0 && (
              <div className="support-chat__welcome">
                <div className="support-chat__welcome-icon"><MessageCircle size={20} /></div>
                <strong>How can I help?</strong>
                <p>Ask me about using CivicPulse. Please don’t share passwords or sensitive information.</p>
                <div className="support-chat__suggestions">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      type="button"
                      key={prompt}
                      disabled={isSending}
                      onClick={() => sendMessage(null, prompt)}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message, index) => (
              <div
                className={`support-chat__message support-chat__message--${message.role}`}
                key={`${message.role}-${index}`}
              >
                {message.text}
              </div>
            ))}

            {isSending && (
              <div className="support-chat__message support-chat__message--model" role="status">
                <span className="support-chat__typing"><i /><i /><i /></span>
                <span className="support-chat__sr-only">Assistant is responding</span>
              </div>
            )}
            {error && <p className="support-chat__error" role="alert">{error}</p>}
            <div ref={messagesEndRef} />
          </div>

          <form className="support-chat__form" onSubmit={(event) => sendMessage(event)}>
            <label className="support-chat__sr-only" htmlFor="support-chat-input">Message the assistant</label>
            <input
              id="support-chat-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask a question..."
              maxLength={2000}
              disabled={isSending}
            />
            <button type="submit" disabled={!input.trim() || isSending} aria-label="Send message">
              <Send size={17} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className={`support-chat__launcher ${isOpen ? 'support-chat__launcher--open' : ''}`}
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? 'Close support chat' : 'Open support chat'}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
};

export default SupportChatbot;
