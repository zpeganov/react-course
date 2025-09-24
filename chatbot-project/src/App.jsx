import { useState, useEffect } from 'react'
import { ChatInput } from './components/ChatInput'
import ChatMessages from './components/ChatMessages'
import { Chatbot } from "supersimpledev";
import './App.css'

   function App(){
        const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem('messages')) || []);
        function checkMessages(){
          if(chatMessages.length === 0){
            return (
              <div className="no-messages-container">
                <p>Welcome to the chatbot project! Send a message using the textbox below</p>
              </div>
            );
          }
      };

      useEffect(() =>{
          Chatbot.addResponses(
            {
              'goodbye': 'See you later!',
              'give me a unique id': function(){
                return `Sure heres a unique id: ${crypto.randomUUID()}`;
              }
            }
          );
        
      }, []);

      useEffect(() => {
        localStorage.setItem('messages', JSON.stringify(chatMessages));
      }, [chatMessages]);

      return (
          <div className="app-container">
            {checkMessages()}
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
