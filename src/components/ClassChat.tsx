import { useState } from 'react';
import { getClassChat, addClassChatMessage } from '../lib/storage';
import type { ClassChatMessage } from '../types';
import './ClassChat.css';

interface ClassChatProps {
  userName: string;
}

export function ClassChat({ userName }: ClassChatProps) {
  const [messages, setMessages] = useState<ClassChatMessage[]>(getClassChat);
  const [text, setText] = useState('');

  const send = () => {
    if (!text.trim()) return;
    const msg: ClassChatMessage = {
      id: crypto.randomUUID(),
      senderName: userName,
      text: text.trim(),
      timestamp: new Date().toISOString(),
    };
    addClassChatMessage(msg);
    setMessages([...messages, msg]);
    setText('');
  };

  const formatTime = (iso: string) =>
    new Date(iso).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });

  return (
    <section className="class-chat">
      <h2>💬 محادثة الصف</h2>
      <div className="chat-messages">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`chat-message ${m.senderName === userName ? 'own' : 'other'}`}
          >
            <div className="chat-sender">{m.senderName}</div>
            <div className="chat-text">{m.text}</div>
            <div className="chat-time">{formatTime(m.timestamp)}</div>
          </div>
        ))}
      </div>
      <div className="chat-input-row">
        <input
          type="text"
          placeholder="اكتب رسالة لزملائك..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
        />
        <button className="btn btn-primary" onClick={send}>إرسال</button>
      </div>
    </section>
  );
}
