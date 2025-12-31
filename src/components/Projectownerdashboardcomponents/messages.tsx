// src/components/Projectownerdashboardcomponents/messages.tsx
import React, { useState } from 'react';
import { Search, MoreVertical, Paperclip, Send } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  timestamp: string;
  sender: 'investor' | 'owner';
}

interface Conversation {
  id: string;
  investorId: string;
  investorName: string;
  project: string;
  avatar: string;
  avatarColor: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  isOnline: boolean;
  messages: Message[];
}

const MessagesTab: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedConversation, setSelectedConversation] = useState<string>('ELT-INV-1234');
  const [messageInput, setMessageInput] = useState('');

  // Mock conversations data
  const conversations: Conversation[] = [
    {
      id: 'ELT-INV-1234',
      investorId: 'ELT-INV-1234',
      investorName: 'ELT',
      project: 'Skyline Residences',
      avatar: 'ELT',
      avatarColor: '#C69A31',
      lastMessage: 'Looking forward to the site visit tomorrow',
      timestamp: '2 hours ago',
      unread: 2,
      isOnline: true,
      messages: [
        {
          id: '1',
          text: 'Hi, I am very interested in the Skyline Residences project. Can we schedule a site visit?',
          timestamp: '10:30 AM',
          sender: 'investor'
        },
        {
          id: '2',
          text: 'Hello! Thank you for your interest. I would be happy to arrange a site visit. When would be convenient for you?',
          timestamp: '10:45 AM',
          sender: 'owner'
        },
        {
          id: '3',
          text: 'Tomorrow afternoon around 3 PM works well for me. Also, could you share the latest RERA updates?',
          timestamp: '11:20 AM',
          sender: 'investor'
        }
      ]
    },
    {
      id: 'REG-INV-5678',
      investorId: 'REG-INV-5678',
      investorName: 'REG',
      project: 'Tech Park Plaza',
      avatar: 'REG',
      avatarColor: '#C69A31',
      lastMessage: 'Can you share the updated financial projections?',
      timestamp: '5 hours ago',
      unread: 0,
      isOnline: false,
      messages: [
        {
          id: '1',
          text: 'Can you share the updated financial projections?',
          timestamp: '5 hours ago',
          sender: 'investor'
        }
      ]
    },
    {
      id: 'ASP-INV-9012',
      investorId: 'ASP-INV-9012',
      investorName: 'ASP',
      project: 'Green Valley Villas',
      avatar: 'ASP',
      avatarColor: '#C69A31',
      lastMessage: 'Thank you for the detailed presentation',
      timestamp: 'Yesterday',
      unread: 0,
      isOnline: false,
      messages: [
        {
          id: '1',
          text: 'Thank you for the detailed presentation',
          timestamp: 'Yesterday',
          sender: 'investor'
        }
      ]
    },
    {
      id: 'RM-SUPPORT',
      investorId: 'RM-SUPPORT',
      investorName: 'RM',
      project: 'General Support',
      avatar: 'RM',
      avatarColor: '#C69A31',
      lastMessage: 'Your request has been forwarded to our team',
      timestamp: '2 days ago',
      unread: 1,
      isOnline: true,
      messages: [
        {
          id: '1',
          text: 'Your request has been forwarded to our team',
          timestamp: '2 days ago',
          sender: 'investor'
        }
      ]
    }
  ];

  const activeConversation = conversations.find(c => c.id === selectedConversation);
  const totalUnread = conversations.reduce((sum, conv) => sum + conv.unread, 0);

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      // Handle sending message
      console.log('Sending message:', messageInput);
      setMessageInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-[#000A35] text-white">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-8">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[#FFFFFF99]">Your Chatroom to discuss with Investors</p>
            {totalUnread > 0 && (
              <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2.5 rounded-lg font-medium transition-colors">
                {totalUnread} Unread
              </button>
            )}
          </div>
          
        </div>
      </div>

      {/* Main Chat Container */}
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden" style={{ height: 'calc(100vh - 280px)' }}>
          <div className="flex h-full">
            <div className="w-80 border-r border-gray-200 flex flex-col">
              {/* Search */}
              <div className="p-4 border-b border-gray-200">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search conversations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>
              </div>

              {/* Conversation List */}
              <div className="flex-1 overflow-y-auto">
                {conversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation.id)}
                    className={`p-4 border-b border-gray-100 cursor-pointer transition-colors relative ${selectedConversation === conversation.id
                        ? 'bg-[#FFF9E6] '
                        : 'hover:bg-gray-50'
                      }`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Avatar */}
                      <div className="relative flex-shrink-0">
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm"
                          style={{ backgroundColor: conversation.avatarColor }}
                        >
                          {conversation.avatar}
                        </div>
                        {conversation.isOnline && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                      </div>

                      {/* Conversation Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <h3 className="font-semibold text-gray-900 text-sm truncate">
                            {conversation.investorId}
                          </h3>
                          {conversation.unread > 0 && (
                            <span className="bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">
                              {conversation.unread}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-600 mb-1">{conversation.project}</p>
                        <p className="text-sm text-gray-500 truncate">{conversation.lastMessage}</p>
                        <p className="text-xs text-gray-400 mt-1">{conversation.timestamp}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            {activeConversation ? (
              <div className="flex-1 flex flex-col">
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-white">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                      style={{ backgroundColor: activeConversation.avatarColor }}
                    >
                      {activeConversation.avatar}
                    </div>
                    <div>
                      <h2 className="font-semibold text-[#000A35]">{activeConversation.investorId}</h2>
                      <p className="text-sm text-gray-600">Re: {activeConversation.project}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {activeConversation.isOnline && (
                      <div className="flex items-center gap-2 bg-[#E8F5E9] px-2 py-1 rounded-md">
                        <div className="w-2 h-2 bg-[#2E7D32] rounded-full"></div>
                        <span className="text-sm text-green-600 font-medium">Online</span>
                      </div>
                    )}
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <MoreVertical className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
                  <div className="space-y-4">
                    {activeConversation.messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.sender === 'owner' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[70%] ${message.sender === 'owner'
                              ? 'bg-[#C69A31] text-white'
                              : 'bg-white text-gray-900 border border-gray-200'
                            } rounded-lg p-4`}
                        >
                          <p className="text-sm">{message.text}</p>
                          <div className="flex items-center justify-end gap-2 mt-2">
                            <p
                              className={`text-xs ${message.sender === 'owner' ? 'text-white/80' : 'text-[#000A35]'
                                }`}
                            >
                              {message.timestamp}
                            </p>
                            {message.sender === 'owner' && (
                              <svg className="w-4 h-4 text-white/80" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                              </svg>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200 bg-white">
                  <div className="flex items-end gap-3">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
                      <Paperclip className="w-6 h-6 text-gray-600 mb-5" />
                    </button>
                    <div className="flex-1">
                      <textarea
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Type your message..."
                        rows={1}
                        className="w-full h-[80px] max-h-[120px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
                      />
                      <p className="text-xs text-gray-400 mt-1">Press Enter to send, Shift+Enter for new line</p>
                    </div>
                    <button
                      onClick={handleSendMessage}
                      className="bg-[#C69A31] hover:bg-[#B58A21] text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 flex-shrink-0 mb-7"
                    >
                      <Send className="w-5 h-5" />
                      Send
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center bg-gray-50">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-10 h-10 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No conversation selected</h3>
                  <p className="text-gray-600">Select a conversation from the sidebar to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesTab;

