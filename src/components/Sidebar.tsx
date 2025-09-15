import React, { useMemo } from 'react';
import { 
  Search, 
  Folder, 
  History as HistoryIcon,
  Compass as Explore,
  MoreHorizontal as MoreHoriz,
  MoreVertical as MoreVert,
  ChevronLeft,
  ChevronRight,
  Rocket,
  Home
} from 'lucide-react';
import logo from '../assets/logo.svg';
import smalllogo from '../assets/smalllogo.svg';

interface Chat {
  id: string;
  title: string;
  timestamp?: Date;
}

const navigationItems = [
  { icon: Home, label: 'Home', shortcut: '⌘ H', active: true },
  { icon: Folder, label: 'Library', shortcut: '⌘ T', active: false },
  { icon: HistoryIcon, label: 'History', shortcut: '⌘ G', active: false },
  { icon: Explore, label: 'Explore', shortcut: '⌘ L', active: false },
];

const Sidebar: React.FC<{
  isCollapsed: boolean;
  onToggle: () => void;
  recentChats: Chat[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onNewChat: () => void;
  selectedChatIndex: number;
}> = ({ isCollapsed, onToggle, recentChats, searchQuery, onSearchChange, onNewChat, selectedChatIndex }) => {
  const filteredChats = useMemo(() => {
    if (!searchQuery) return recentChats;
    return recentChats.filter(chat =>
      chat.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [recentChats, searchQuery]);

  if (isCollapsed) {
    return (
      <div className="w-16 h-screen bg-[#f8f9fc] border-r border-gray-200 flex flex-col items-center py-4">
        <button 
          onClick={onNewChat}
          className="mb-4  rounded-lg flex items-center justify-center  transition-colors"
        >
          <img src={smalllogo} alt="Logo" className="w-14 h-12" />
        </button>
        
        <button 
          onClick={onToggle} 
          className="mb-6 p-2 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        
        <div className="flex flex-col gap-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`p-2.5 rounded-lg transition-colors ${
                  item.active 
                    ? 'bg-white shadow-sm border border-gray-100' 
                    : 'hover:bg-gray-200'
                }`}
                title={item.label}
              >
                <Icon className="w-5 h-5 text-gray-700" />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 h-screen bg-[#f8f9fc] border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="w-32 h-22" />
          </div>
          <button 
            onClick={onToggle}
            className="p-1 bg-[#e8f0fe] rounded-l-full hover:bg-[#d2e3fc] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search for chats..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />
        </div>
      </div>

  
      <div className="px-3 py-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg mb-1 transition-colors ${
                item.active
                  ? 'bg-white shadow-sm border border-gray-100'
                  : 'hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className="w-5 h-5 text-gray-700" />
                <span className="text-sm text-gray-700">{item.label}</span>
              </div>
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {item.shortcut}
              </span>
            </button>
          );
        })}
      </div>


      <div className="flex-1 overflow-y-auto px-3 py-2">
        <h3 className="text-sm font-semibold text-gray-900 mb-2 px-1">Recent Chats</h3>
        <div className="space-y-1">
          {filteredChats.map((chat, index) => (
            <div
              key={chat.id}
              className={`relative w-full text-left px-2 py-2 rounded-lg text-xs text-gray-700 hover:bg-gray-100 transition-colors line-clamp-2 cursor-pointer ${
                index === selectedChatIndex ? 'bg-white border border-gray-200' : ''
              }`}
            >
              {chat.title}
              {index === selectedChatIndex && (
                <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 bg-[#e8f0fe] rounded hover:bg-[#d2e3fc]">
                  <MoreHoriz className="w-3 h-3" />
                </button>
              )}
            </div>
          ))}
        </div>
        <button className="text-xs text-blue-500 hover:underline mt-2 px-1">
          View All →
        </button>
      </div>

      {/* Bottom Cards */}
      <div className="p-3 space-y-2">
   
        <div className="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 border border-gray-200 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-gray-800">Try Pro!</p>
              <p className="text-xs text-gray-600">Upgrade for smarter AI and more...</p>
            </div>
            <button className="p-2 bg-[#f8f9fc] rounded-lg hover:bg-white transition-colors">
              <Rocket className="w-4 h-4 text-gray-700" />
            </button>
          </div>
        </div>

    
        <div className="bg-white border border-gray-200 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-xs font-medium text-gray-700">L</span>
              </div>
              <span className="text-sm text-gray-700">Lawrence Cruz</span>
            </div>
            <button className="p-2 bg-[#f8f9fc] rounded-lg hover:bg-gray-100 transition-colors">
              <MoreVert className="w-4 h-4 text-gray-700" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;