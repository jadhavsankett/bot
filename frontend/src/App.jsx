import { useState, useRef, useEffect } from 'react';
import { io } from "socket.io-client";
import { 
  RiMore2Line, 
  RiAttachment2, 
  RiCameraLine, 
  RiSendPlaneFill, 
  RiEmotionHappyLine,
  RiCheckDoubleFill,
  RiMoonFill,
  RiSunFill
} from 'react-icons/ri';
import './App.css';

function App() {
  const [socket , setsocket] = useState(null)
  const [darkMode, setDarkMode] = useState(false);
  const [messages, setMessages] = useState([

  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;
    
    // Add user message
    const newUserMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      read: false
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    socket.emit("ai-message",inputValue)
    setInputValue('');

  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(()=>{
  let socketInstance = io("http://localhost:3000")
  setsocket(socketInstance)

  socketInstance.on('ai-message-response',(response)=>{
     const botResponse = {
       id: Date.now() + 1,
       text: response,
       timestamp:new Date().toLocaleTimeString(),
       sender: 'bot',
       time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
       avatar: 'https://i.pinimg.com/1200x/0c/c3/d1/0cc3d140661d912cc46b6261de26a01d.jpg',
     }

     setMessages(prevMessage => [...prevMessage ,botResponse])
  })

  },[])

  return (
    <div className={`instagram-chat ${darkMode ? 'dark-mode' : ''}`}>
      <div className="chat-header">
        <div className="user-info">
          <img 
            src="https://i.pinimg.com/1200x/0c/c3/d1/0cc3d140661d912cc46b6261de26a01d.jpg" 
            alt="Profile" 
            className="profile-pic"
          />
          <div>
            <h3>bot</h3>
            <p className="status">Active now</p>
          </div>
        </div>
        <div className="header-actions">
          <button className="icon-button" onClick={toggleDarkMode}>
            {darkMode ? <RiSunFill size={20} /> : <RiMoonFill size={20} />}
          </button>
          <button className="icon-button">
            <RiMore2Line size={20} />
          </button>
        </div>
      </div>
      
      <div className="chat-messages">
        <div className="date-divider">
          <span>Today</span>
        </div>
        
        {messages.map((message) => (
          <div 
            key={message.id} 
            className={`message-container ${message.sender}`}
          >
            {message.sender === 'other' && (
              <img 
                src={message.avatar} 
                alt="Profile" 
                className="message-avatar"
              />
            )}
            <div className="message-content">
              <div className={`message-bubble ${message.sender}`}>
                {message.text}
              </div>
              <div className="message-time">
                {message.time}
                {message.sender === 'me' && (
                  <span className="read-receipt">
                    <RiCheckDoubleFill size={12} color={message.read ? '#3797F0' : '#8e8e8e'} />
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="chat-input-container">
        <button className="attachment-button">
          <RiAttachment2 size={24} />
        </button>
        <div className="input-wrapper">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Message..."
          />
          {inputValue ? (
            <button onClick={handleSendMessage} className="send-button active">
              <RiSendPlaneFill size={24} />
            </button>
          ) : (
            <button className="send-button">
              <RiEmotionHappyLine size={24} />
            </button>
          )}
        </div>
        <button className="camera-button">
          <RiCameraLine size={24} />
        </button>
      </div>
    </div>
  );
}

export default App;