import React, { useState, useRef, useCallback } from 'react';
import { 
  Paperclip,
  Camera,
  X,
  Trash2,
  Send,
  Sparkles,
  FileText,
  Share2,
  AlertCircle,
} from 'lucide-react';

import chatgpticon from '../assets/chatgpt.svg';

interface SuggestionCard {
  id: number;
  text: string;
  icon: React.ReactNode;
}

interface Attachment {
  id: string;
  name: string;
  type: string;
  size: string;
}

interface Message {
  id: string;
  text: string;
  timestamp: Date;
  isUser: boolean;
}

const suggestionCards: SuggestionCard[] = [
  { id: 1, text: "Give me a concise summary of this meeting transcript", icon: <Sparkles className="w-5 h-5" /> },
  { id: 2, text: "Write a product description for a minimalist smartwatch", icon: <Sparkles className="w-5 h-5" /> },
  { id: 3, text: "Provide a polite response to a customer asking for a refund", icon: <Sparkles className="w-5 h-5" /> },
];

const MainChat: React.FC<{
  onSendMessage: (message: string) => void;
  onNewChat: () => void;
  messages: Message[];
}> = ({ onSendMessage, onNewChat, messages }) => {
  const [inputValue, setInputValue] = useState('');
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [selectedCard, setSelectedCard] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleSuggestionClick = (text: string, id: number) => {
    setSelectedCard(id);
    setTimeout(() => {
      onSendMessage(text);
      setSelectedCard(null);
    }, 200);
  };

  const handleSendMessage = () => {
    if (inputValue.trim() || attachments.length > 0) {
      let message = inputValue;
      if (attachments.length > 0) {
        message += ` [${attachments.length} file(s) attached]`;
      }
      onSendMessage(message);
      setInputValue('');
      setAttachments([]);
    }
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const newAttachments = files.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      type: file.type,
      size: `${(file.size / 1024).toFixed(1)} KB`
    }));

    setAttachments(prev => [...prev, ...newAttachments]);
  }, []);

  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    const items = Array.from(e.clipboardData.items);
    const files = items.filter(item => item.kind === 'file')
      .map(item => item.getAsFile())
      .filter((file): file is File => file !== null);

      if (files.length > 0) {
      const newAttachments = files.map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: file.type,
        size: `${(file.size / 1024).toFixed(1)} KB`
      }));
      setAttachments(prev => [...prev, ...newAttachments]);
    }
  }, []);

  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(att => att.id !== id));
  };

  const clearAllAttachments = () => {
    setAttachments([]);
  };

  return (
    <div className="flex-1 flex flex-col h-screen bg-white">
    {/* // Header */}
      <div className="border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src={chatgpticon} alt="Logo" className="w-44 h-22" >
         
          </img>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Share2 className="w-4 h-4 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <AlertCircle className="w-4 h-4 text-gray-600" />
          </button>
          <button
            onClick={onNewChat}
            className="bg-blue-500 text-white text-sm px-4 py-2 rounded-full hover:bg-blue-600 transition-colors"
          >
            + New Chat
          </button>
        </div>
      </div>

   
      <div className="flex-1 overflow-y-auto p-6">
        {messages.length === 0 ? (
          <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl font-bold mb-2">New Chat</h1>
            <p className="text-lg mb-2">👋 Hi Laurence!</p>
            <p className="text-lg mb-8">What do you want to learn today?</p>

           
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {suggestionCards.map((card) => (
                <button
                  key={card.id}
                  onClick={() => handleSuggestionClick(card.text, card.id)}
                  className={`p-4 border-2 rounded-xl transition-all text-left ${
                    selectedCard === card.id
                      ? 'bg-blue-50 border-blue-500'
                      : 'bg-white border-gray-200 hover:border-blue-400 hover:bg-blue-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-blue-500">{card.icon}</div>
                    {selectedCard === card.id && (
                      <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <p className={`text-sm ${
                    selectedCard === card.id ? 'text-blue-700 font-medium' : 'text-gray-700'
                  }`}>
                    {card.text}
                  </p>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div className="flex items-start gap-3 max-w-[80%]">
                  {!message.isUser && (
                    <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">AI</span>
                    </div>
                  )}
                  <div
                    className={`px-4 py-2.5 rounded-lg ${
                      message.isUser
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {message.text}
                  </div>
                  {message.isUser && (
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-medium text-gray-700">L</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-gray-200 p-4">
        <div className="max-w-3xl mx-auto">
       
          {attachments.length > 0 && (
            <div className="mb-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-gray-700">Attached Files</span>
                <button 
                  onClick={clearAllAttachments}
                  className="p-1 hover:bg-gray-200 rounded transition-colors"
                  title="Delete all attachments"
                >
                  <Trash2 className="w-4 h-4 text-gray-600" />
                </button>
              </div>
              <div className="space-y-2">
                {attachments.map((attachment) => (
                  <div
                    key={attachment.id}
                    className="flex items-center justify-between bg-white p-2 rounded border border-gray-200"
                  >
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">{attachment.name}</span>
                      <span className="text-xs text-gray-500">({attachment.size})</span>
                    </div>
                    <button
                      onClick={() => removeAttachment(attachment.id)}
                      className="p-1 hover:bg-gray-100 rounded transition-colors"
                      title="Remove attachment"
                    >
                      <X className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div
            ref={dropZoneRef}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative transition-all ${
              isDragging ? 'ring-2 ring-blue-500 ring-offset-2 rounded-lg' : ''
            }`}
          >
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              onPaste={handlePaste}
              placeholder="Ask me a question..."
              className="w-full px-4 py-3 pr-24 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={1}
              style={{ minHeight: '44px', maxHeight: '120px' }}
            />
            <div className="absolute right-2 bottom-2 flex items-center gap-1">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                onChange={(e) => {
                  const files = Array.from(e.target.files || []);
                  const newAttachments = files.map(file => ({
                    id: Math.random().toString(36).substr(2, 9),
                    name: file.name,
                    type: file.type,
                    size: `${(file.size / 1024).toFixed(1)} KB`
                  }));
                  setAttachments(prev => [...prev, ...newAttachments]);
                }}
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                title="Attach files"
              >
                <Paperclip className="w-4 h-4 text-gray-500" />
              </button>
              <button
                className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                title="Camera"
              >
                <Camera className="w-4 h-4 text-gray-500" />
              </button>
              <button
                onClick={handleSendMessage}
                className="ml-1 p-1.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!inputValue.trim() && attachments.length === 0}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="text-xs text-gray-400 text-right mt-1">
            {inputValue.length}/1000
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainChat;