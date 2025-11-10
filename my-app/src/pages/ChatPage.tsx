import React, { useState, useEffect, useRef } from 'react';

const ChatPage: React.FC = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState('');
  const chatHistoryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatHistoryRef.current) {
      chatHistoryRef.current.scrollTop = chatHistoryRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      setMessages([...messages, { text: inputValue, user: 'user' }]);
      setInputValue('');
      // Add logic to send message to the backend
    }
  };

  return (
    <div id="homePage" className="min-h-screen flex flex-col gradient-light">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-effect shadow-elegant border-b border-white/20 p-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-soft">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"></path>
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-construction-dark">Construction AI Assistant</h1>
              <p className="text-sm text-construction-grey">Ready to help with your construction queries</p>
            </div>
          </div>
          <button id="logoutBtn" className="p-2 rounded-lg text-construction-grey hover:text-construction-dark hover:bg-white/50 transition-all duration-300 hover-lift">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
            </svg>
          </button>
        </div>
      </header>

      {/* Chat History Area */}
      <div id="chatHistory" ref={chatHistoryRef} className="flex-1 overflow-y-auto p-4 pb-44 pt-24">
        <div className="max-w-4xl mx-auto space-y-4">
          {/* Welcome message */}
          <div className="chat-message flex justify-start">
            <div className="glass-effect rounded-2xl p-4 shadow-soft max-w-xs md:max-w-md lg:max-w-lg hover-lift">
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center mr-2 shadow-soft">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <span className="text-sm font-semibold text-construction-dark">AI Assistant</span>
              </div>
              <p className="text-construction-dark leading-relaxed">Hello! I'm your Construction AI Assistant. I can help you with construction-related questions, project information, and more. How can I assist you today?</p>
            </div>
          </div>
          {messages.map((msg, index) => (
            <div key={index} className={`chat-message flex ${msg.user === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className="glass-effect rounded-2xl p-4 shadow-soft max-w-xs md:max-w-md lg:max-w-lg hover-lift">
                <p className="text-construction-dark leading-relaxed">{msg.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Input Bar (Fixed at bottom) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 glass-effect border-t border-white/20 p-4 shadow-elegant">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-end space-x-3">
            <textarea
              id="messageInput"
              placeholder="Type your message here..."
              className="auto-resize w-full p-4 pr-14 glass-effect border-2 border-white/20 rounded-xl focus:ring-2 focus:ring-construction-blue focus:border-construction-blue outline-none resize-none min-h-[56px] max-h-32 transition-all duration-300 shadow-soft"
              rows={1}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
            ></textarea>
            <button
              id="sendBtn"
              className="flex-shrink-0 p-4 gradient-primary text-white rounded-xl hover:shadow-elegant focus:outline-none focus:ring-4 focus:ring-construction-blue/30 transition-all duration-300 hover-lift shadow-soft"
              onClick={handleSendMessage}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;

