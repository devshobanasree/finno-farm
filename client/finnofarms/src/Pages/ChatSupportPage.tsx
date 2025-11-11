import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';

const socket = io('https://www.chat.finnofarms.in');

interface Message {
  _id: string;  
  from: string; 
  message: string;
  userId: string; 
  createdAt?: string;  
}

const UserChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const userId = localStorage.getItem("userMobileNo") || '';
  
  useEffect(() => {
    if (userId) {
      socket.emit('joinRoom', userId);

      const handlePreviousMessages = (fetchedMessages: Message[]) => {
        setMessages(fetchedMessages);
      };

      const handleNewMessage = (message: Message) => {
        setMessages((prevMessages) => {
          if (!prevMessages.some((msg) => msg._id === message._id)) {
            return [...prevMessages, message];
          }
          return prevMessages;
        });
      };

      socket.on('previousMessages', handlePreviousMessages);
      socket.on('newMessage', handleNewMessage);

      return () => {
        socket.off('previousMessages', handlePreviousMessages);
        socket.off('newMessage', handleNewMessage);
        socket.emit('leaveRoom', userId); 
      };
    }
  }, [userId, messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return; 

    const messageData: Message = {
      _id: Date.now().toString(),
      from: 'user',
      message: newMessage,
      userId,
    };

    socket.emit('sendMessage', messageData); 
    setMessages((prevMessages) => [...prevMessages, messageData]); 
    setNewMessage('');
  };

  return (
    <div className='flex p-3 flex-col items-center justify-center'>
      <h2 className='mb-6 font-manrope text-lg md:text-xl text-center lg:text-2xl font-semibold text-brand-dark'>Finno Chat Support</h2>
      <div className="overflow-y-auto font-manrope bg-gray-100 min-h-64 rounded-md p-3 max-h-72 my-10 lg:w-3/4 w-full flex flex-col">
        {messages.map((msg) => (
          <div key={msg._id} className={`flex justify-${msg.from === 'admin' ? 'start' : 'end'} mb-2`}>
            <div 
              className={`lg:w-80 p-3 rounded-lg ${msg.from === 'admin' ? 'bg-brand-muted text-white' : 'bg-black text-white'}`}
              style={{ maxWidth: '80%', wordBreak: 'break-word' }}
            >
              <strong>{msg.from === 'admin' ? 'Admin' : 'You'}:</strong> {msg.message}
            </div>
          </div>
        ))}
      </div>
      <div className='flex lg:w-3/4 w-full items-center justify-center gap-3'>
        <input 
          type="text" 
          value={newMessage} 
          onChange={(e) => setNewMessage(e.target.value)} 
          placeholder="Type a message..." 
          className='py-2 mt-2 font-manrope px-4 w-full appearance-none transition duration-200 ease-in-out border text-input text-13px lg:text-sm font-body rounded placeholder-[#B3B3B3] min-h-12  focus:ring-0 text-brand-dark border-border-two focus:border-2 focus:outline-none focus:border-brand h-11 md:h-12'
          aria-label="Message input"
        />
        <button onClick={handleSendMessage} className={"group mt-2 text-[13px] md:text-sm lg:text-15px leading-4 inline-flex items-center cursor-pointer transition ease-in-out duration-300 font-body font-semibold text-center justify-center tracking-[0.2px] rounded placeholder-white focus-visible:outline-none focus:outline-none h-11 md:h-[50px] bg-brand text-brand-light font-manrope px-5 lg:px-6 py-4 md:py-3.5 lg:py-4 hover:text-white hover:bg-opacity-90 focus:bg-opacity-70 w-64"}>
          Send
        </button>
      </div>
    </div>
  );
};

export default UserChat;
