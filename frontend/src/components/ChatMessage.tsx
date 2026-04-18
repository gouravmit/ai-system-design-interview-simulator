import React, { type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import './ChatMessage.css';
import { MermaidRenderer } from './MermaidRenderer';

interface ChatMessageProps {
  role: 'user' | 'model';
  content: string;
}

interface CodeProps {
  node?: any;
  inline?: boolean;
  className?: string;
  children?: ReactNode;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ role, content }) => {
  const isUser = role === 'user';
  
  // Extract diagrams out of the content
  const mermaidBlocks: string[] = [];
  const cleanContent = content.replace(/```mermaid\n?([\s\S]*?)```/g, (_, p1) => {
    mermaidBlocks.push(p1);
    return '';
  });
  
  return (
    <div className={`message-wrapper ${isUser ? 'user-wrapper' : 'ai-wrapper'}`}>
      <div className={`message-bubble ${isUser ? 'user-bubble' : 'ai-bubble'}`}>
        <div className="markdown-content">
          <ReactMarkdown
            components={{
              code({ node, inline, className, children, ...props }: CodeProps) {
                const match = /language-(\w+)/.exec(className || '');
                
                return !inline && match ? (
                  <div className="code-block-wrapper">
                    <div className="code-header">{match[1]}</div>
                    <pre className={className}>
                      <code className={className} {...props}>
                        {children}
                      </code>
                    </pre>
                  </div>
                ) : (
                  <code className={className} {...props}>
                    {children}
                  </code>
                );
              }
            }}
          >
            {cleanContent}
          </ReactMarkdown>
          
          {mermaidBlocks.map((chart, index) => (
            <MermaidRenderer key={index} chart={chart} />
          ))}
        </div>
      </div>
    </div>
  );
};
