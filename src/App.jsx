import { useState } from 'react'
import { ChatInput } from './components/ChatInput.jsx'
import { ChatMessage } from './components/ChatMessage.jsx'
import { ChatMessages } from './components/ChatMessages.jsx'
import './App.css'

function App() {
  const array = useState([
    {
      message: "Hello chatbot",
      sender: "user",
      id: 'id1'
    },
    {
      message: "Hello user",
      sender: "robot",
      id: 'id2'
    },
    {
      message: "can you get me today's date?",
      sender: "user",
      id : 'id3'
    },
    {
      message: "Sure, today's date is 2024-06-01",
      sender: "robot",
      id : 'id4'
    }
  ]);
  const [chatMessages, setChatMessages] = array;
  // const chatMessages = array[0];
  // const setChatMessages = array[1];

  return ( 
    <div className="chat-container">  
      <ChatInput 
        chatMessages = {chatMessages}
        setChatMessages = {setChatMessages}
      />
      < ChatMessages 
        chatMessages = {chatMessages}
      />
    </div> 
  );
}

export default App
