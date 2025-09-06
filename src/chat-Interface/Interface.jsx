import './Interface.css'
import { useState ,useEffect,useRef} from 'react';
import axios from 'axios';
import { ArrowLeft } from "lucide-react";
import { Link } from 'react-router-dom';



function  Interface({chatbot}) {
  const pageBodyClass = "pageBody";
  const [messages, setMessages] = useState([]);
  const chatEndRef = useRef(null);

  const handleSend = (newMessage) => {
    setMessages((prev) => [...prev, newMessage]);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <>
    <BackButton chatbot={chatbot}/>
    <img src='/LOGO2.png' className='interface-logo'/>
    <div className={pageBodyClass}>
        

      <div className="chatScrollArea">
        
        {messages.map((msg, index) => {

          

          // Otherwise, render as text message
          return (
            <div key={index} className="messageWrapper">
              <MyMsg message={msg} />
              <ChatbotMsg message={msg}  />
            </div>
          );
        })}
        <div ref={chatEndRef} />
      </div>

      <div className="chat-wrapper">
        <ChatBox onSend={handleSend}/>
      </div>
    </div>
    </>
  );
}

function ChatBox({ onSend }) {
  const [message, setMessage] = useState('');

  const handleSendClick = () => {
    if (message.trim() !== '') {
      onSend(message);         // Send to parent
      setMessage('');          // Clear input
    }
  };

  return (
    <div className="chat-wrapper">
      <div className="chat-container">
        <textarea
          className="chat-box"
          rows="1"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>
        <div className="send-icon" onClick={handleSendClick}></div>
      </div>

      <div className="icon-row">
        <div className="icon "></div>
        <div className="icon "></div>
        <div className="icon "></div>
        <div className="icon "></div>
        <div className="icon "></div>
      </div>
    </div>
  );
}



function MyMsg({ message }) {

  return (
    <div className="MyMsg">
      <p>{message}</p>
    </div>
  );
}


function ChatbotMsg({ message}) {
  const [responseText, setResponseText] = useState('');
  const [loading, setLoading] = useState(true); // track loading
  

  useEffect(() => {
    async function sendMessage() {
      try {
        const response = await axios.post(
          'http://localhost:3000/api/',
          message,
          {
            headers: {
              'Content-Type': 'text/plain',
            },
          }
        );

        
        setResponseText(response.data.data);
      } catch (error) {
        console.error('Error sending text:', error);
        setResponseText('Error sending message.');
      }
      finally {
        setLoading(false); // stop loading in all cases
      }
    }

    sendMessage();
  }, [message]); 

  return (
<div className="ChatbotMsg">
      {loading ? (
        <div className="dot-loader">
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>
      ) : (
        <p>{responseText}</p>
      )}
</div>
  );
}

const BackButton = ({ chatbot}) => {
  return (
    <Link to="/dashboard">
      <button className="back-button" aria-label="Go back">
        <span className="status-circle"></span>
        <span className="button-text">{chatbot}</span>
        <ArrowLeft size={20} color="#fff" />
      </button>
    </Link>
  );
};




export default Interface;
