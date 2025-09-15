import  { useState } from 'react';
import Sidebar from './Sidebar';
import MainChat from './MainChat';

interface Chat {
  id: string;
  title: string;
  timestamp?: Date;
}

interface Message {
  id: string;
  text: string;
  timestamp: Date;
  isUser: boolean;
}

const initialRecentChats: Chat[] = [
  { id: '1', title: "Write a Shakespearean sonnet about a cat that believes it's a dog." },
  { id: '2', title: "If cereal commercials were directed by Christopher Nolan, what would the script look like?" },
  { id: '3', title: "Renewable Energy Trends" },
  { id: '4', title: "Describe a medieval jousting tournament where all the knights are actually raccoons in armor." },
  { id: '5', title: "What would a job interview be like if aliens were hiring humans for intergalactic customer service?" },
];

function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [recentChats, setRecentChats] = useState<Chat[]>(initialRecentChats);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);

  const handleSendMessage = (text: string) => {
    const newMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      text,
      timestamp: new Date(),
      isUser: true,
    };
    setMessages((prev) => [...prev, newMessage]);

    if (!currentChatId) {
      const newChat: Chat = {
        id: Math.random().toString(36).substr(2, 9),
        title: text.length > 50 ? text.substring(0, 50) + '...' : text,
        timestamp: new Date(),
      };
      setRecentChats((prev) => [newChat, ...prev]);
      setCurrentChatId(newChat.id);
    }

    setTimeout(() => {
      const aiResponse: Message = {
        id: Math.random().toString(36).substr(2, 9),
        text: "I'll help you with that. Let me think about your request and provide you with a comprehensive response...",
        timestamp: new Date(),
        isUser: false,
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);
  };

  const handleNewChat = () => {
    setMessages([]);
    setCurrentChatId(null);
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        recentChats={recentChats}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNewChat={handleNewChat}
        selectedChatIndex={2}
      />
      <MainChat
        onSendMessage={handleSendMessage}
        onNewChat={handleNewChat}
        messages={messages}
      />
    </div>
  );
}

export default App;