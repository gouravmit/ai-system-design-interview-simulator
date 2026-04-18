import { useState, useRef, useEffect } from 'react';
import { Send, TerminalSquare, Image as ImageIcon } from 'lucide-react';
import { ChatMessage } from './components/ChatMessage';
import './App.css';

interface Message {
  role: 'user' | 'model';
  content: string;
}

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content: "Hello! I am your AI System Design Interviewer. What distributed system would you like to design today? Or would you prefer I give you a prompt?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    
    const newMessages: Message[] = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMsg,
          history: messages,
        }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      setMessages([...newMessages, { role: 'model', content: data.response }]);
    } catch (error) {
      console.error("Error communicating with backend:", error);
      setMessages([...newMessages, { role: 'model', content: "**Error**: Unable to reach backend. Please ensure the FastAPI server is running and GEMINI_API_KEY is configured." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateArchitecture = () => {
    if (isLoading) return;
    const sysPromptMsg = "Could you please visualize the architecture of the component or system we are discussing right now using a Mermaid diagram?";
    
    const newMessages: Message[] = [...messages, { role: 'user', content: sysPromptMsg }];
    setMessages(newMessages);
    setIsLoading(true);

    fetch('http://localhost:8000/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: sysPromptMsg,
        history: messages,
      }),
    })
    .then(async res => {
      if (!res.ok) throw new Error('Network response was not ok');
      const data = await res.json();
      setMessages([...newMessages, { role: 'model', content: data.response }]);
    })
    .catch(error => {
      console.error("Error communicating with backend:", error);
      setMessages([...newMessages, { role: 'model', content: "**Error**: Unable to reach backend." }]);
    })
    .finally(() => {
      setIsLoading(false);
    });
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>AI System Design Interview Simulator</h1>
        <p>Premium System Design Interview Simulator</p>
      </header>

      <main className="chat-container">
        <div className="messages-area">
          {messages.map((msg, index) => (
            <ChatMessage key={index} role={msg.role} content={msg.content} />
          ))}
          {isLoading && (
            <div className="typing-indicator">
              <p>AI is thinking...</p>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="input-area">
          <div className="quick-actions">
            <button 
              className="quick-action-btn glass-panel" 
              onClick={handleGenerateArchitecture}
              disabled={isLoading || messages.length < 3}
              title={messages.length < 3 ? "Discuss the architecture first before generating a diagram" : "Generate Mermaid diagram of current architecture"}
            >
              <ImageIcon size={14} />
              <span>Generate Architecture Diagram</span>
            </button>
          </div>
          <form className="input-form glow-effect" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Explain why you'd use Kafka here, or ask a question..."
              disabled={isLoading}
            />
            <button type="submit" className="send-button" disabled={!input.trim() || isLoading}>
              <Send size={20} />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default App;
