import { useState, useEffect } from 'react';
import { ChatInput } from './components/ChatInput';
import { Chatbot } from 'supersimpledev';
import ChatMessages from './components/ChatMessages';
import './App.css'

  /* Before our custom useAutoScroll hook
    function ChatMessages({ chatMessages }) {

    const chatMessagesRef = React.useRef(null);

    React.useEffect(() => {
      const containerElem = chatMessagesRef.current;
      if (containerElem) {
        containerElem.scrollTop = containerElem.scrollHeight;
      }
    }, [chatMessages]);
  */


 function App() {
    const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem('messages')) || []);
        
    // Destructuring but with a state variable array
    // const [chatMessages, setChatMessages] = array
    // Before Array Destructuring
    // const chatMessages = array[0];
    // const setChatMessages = array[1];

    useEffect(() => {
      Chatbot.addResponses({
        'hi': 'Hello there! How can I help?',
        'give me a unique id': function() {
        return `Sure! Here's a unique ID: ${crypto.randomUUID()}`;
      }
      })
    })

    useEffect(() => {
       localStorage.setItem('messages', JSON.stringify(chatMessages))
    })

    return(
        <div className="app-container">
        {chatMessages.length === 0 && (
          <p className="welcome-message">
            Welcome to the chatbot project! Send a message using the textbox below.
          </p>
        )}
          <ChatMessages 
            chatMessages={chatMessages}
        />
          <ChatInput 
            chatMessages={chatMessages}
            setChatMessages={setChatMessages}
        />
      </div>
    );
}

export default App
