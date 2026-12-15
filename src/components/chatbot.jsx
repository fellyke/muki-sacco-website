
import { useState, useEffect, useRef } from "react";
import "./chatbot.css";

const quickQuestions = [
  "Loan products",
  "How to become a member",
  "Mobile banking",
  "MUKI SACCO branches",
  "Contact customer care",
  "Paybill",
];

const responses = [
  {
    keywords: ["loan", "borrow", "credit"],
    answer:
      "MUKI SACCO offers several loan products, including School Fees, Boda Boda, Ngombe, Biashara, Tatua, Youth, Water Tank, Asset Financing and E-Loan. Which loan would you like to know more about?",
  },
  {
    keywords: ["member", "membership", "join", "register"],
    answer:
      "To become a MUKI SACCO member, visit one of our branches for membership guidance and registration requirements. Our customer care team can also assist you.",
  },
  {
    keywords: ["mobile banking", "digital banking", "850", "*850"],
    answer:
      "MUKI SACCO provides digital banking services. Members can explore mobile banking and USSD services through *850#. Contact customer care if you need assistance accessing these services.",
  },
  {
    keywords: ["branch", "branches", "location", "where"],
    answer:
      "MUKI SACCO has branches in Ndunyu Njeru (Main Branch), Engineer, Kwa Haraka, Geta, Murungaru, Naivasha, Mlolongo, Miharati, Gilgil and Ol Kalou.",
  },
  {
    keywords: ["contact", "phone", "call", "email", "customer care"],
    answer:
      "You can contact MUKI SACCO through:\nPhone: 0711 794 957\nEmail: info@mukisacco.co.ke\nWorking hours: Monday to Friday, 8:30 AM – 4:00 PM.",
  },
  {
    keywords: ["paybill", "mpesa", "m-pesa", "payment", "deposit"],
    answer:
      "You can make payments to MUKI SACCO conveniently through M-Pesa. Use Paybill Number 469988. Go to M-Pesa, select Lipa na M-Pesa, then Paybill, enter 469988 as the business number, enter your correct MUKI SACCO account number, and follow the prompts to complete your payment. Remember to keep your M-Pesa confirmation message.",
  },
  {
    keywords: ["insurance", "mukcop"],
    answer:
      "MUKI SACCO offers insurance services through MUKCOP. Contact our customer care team for information about available insurance products.",
  },
];

function getResponse(message) {
  const text = message.toLowerCase().trim();

  if (
    ["hi", "hello", "hey", "good morning", "good afternoon"].includes(text)
  ) {
    return "Hello! Welcome to MUKI SACCO. How can I assist you today?";
  }

  const match = responses.find((item) =>
    item.keywords.some((keyword) => text.includes(keyword))
  );

  if (match) return match.answer;

  return "Thank you for contacting MUKI SACCO. I can help with loans, membership, mobile banking, branches, payments and customer support. Please try asking about one of these services.";
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showAskNotification, setShowAskNotification] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! Welcome to MUKI SACCO. I'm your virtual assistant. How can I help you today?",
    },
  ]);

  const latestAnswerRef = useRef(null);
  const typingTimerRef = useRef(null);

  // Show Ask MUKI notification after 3 seconds
  useEffect(() => {
    if (isOpen) return;

    const timer = setTimeout(() => {
      setShowAskNotification(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, [isOpen]);

  // Hide notification automatically after 6 seconds
  useEffect(() => {
    if (!showAskNotification) return;

    const timer = setTimeout(() => {
      setShowAskNotification(false);
    }, 6000);

    return () => clearTimeout(timer);
  }, [showAskNotification]);

  // Scroll to latest message or typing indicator
  useEffect(() => {
    if (isOpen) {
      latestAnswerRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [messages, isOpen, isTyping]);

  // Clean up typing timer when component unmounts
  useEffect(() => {
    return () => {
      if (typingTimerRef.current) {
        clearTimeout(typingTimerRef.current);
      }
    };
  }, []);

  function openChat() {
    setIsOpen(true);
    setShowAskNotification(false);
  }

  // Send message and display typing animation
  function sendMessage(text = message) {
    const userMessage = text.trim();

    if (!userMessage || isTyping) return;

    const botResponse = getResponse(userMessage);

    // Display visitor message immediately
    setMessages((previous) => [
      ...previous,
      {
        sender: "user",
        text: userMessage,
      },
    ]);

    setMessage("");
    setIsTyping(true);

    // Simulate chatbot typing
    typingTimerRef.current = setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        {
          sender: "bot",
          text: botResponse,
        },
      ]);

      setIsTyping(false);
      typingTimerRef.current = null;
    }, 1200);
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  return (
    <div className="muki-chatbot">

      {/* CHAT WINDOW */}
      {isOpen && (
        <section className="chat-window">

          {/* CHAT HEADER */}
          <header className="chat-header">

            <img src="/logo.png" alt="MUKI SACCO logo" />

            <div className="chat-header-info">
              <h3>MUKI SACCO Assistant</h3>

              <span>
                <i className="online-dot"></i>
                Here to help you
              </span>
            </div>

            <button
              className="close-chat"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              ×
            </button>

          </header>

          {/* CHAT MESSAGES */}
          <div className="chat-messages">

            {messages.map((item, index) => (
              <div
                key={index}
                ref={
                  index === messages.length - 1
                    ? latestAnswerRef
                    : null
                }
                className={`message-row ${item.sender}`}
              >

                {item.sender === "bot" && (
                  <img src="/logo.png" alt="" />
                )}

                <div className="message-bubble">
                  {item.text}
                </div>

              </div>
            ))}

            {/* TYPING INDICATOR */}
            {isTyping && (
              <div
                className="message-row bot typing-row"
                ref={latestAnswerRef}
              >

                <img src="/logo.png" alt="" />

                <div className="typing-bubble">

                  <div className="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <small>MUKI is typing...</small>

                </div>

              </div>
            )}

            {/* QUICK QUESTIONS */}
            <div className="quick-questions">

              <p>What else would you like to know?</p>

              {quickQuestions.map((question) => (
                <button
                  key={question}
                  onClick={() => sendMessage(question)}
                  disabled={isTyping}
                >
                  {question}
                  <span>›</span>
                </button>
              ))}

            </div>

            <div ref={latestAnswerRef} />

          </div>

          {/* CHAT INPUT */}
          <form
            className="chat-input-area"
            onSubmit={handleSubmit}
          >

            <input
              type="text"
              placeholder={
                isTyping
                  ? "MUKI is typing..."
                  : "Type your message..."
              }
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              disabled={isTyping}
            />

            <button
              type="submit"
              aria-label="Send message"
              disabled={isTyping || !message.trim()}
            >
              ➤
            </button>

          </form>

          {/* CHAT FOOTER */}
          <div className="chat-footer">
            Powered by MUKI SACCO
          </div>

        </section>
      )}

      {/* ASK MUKI NOTIFICATION */}
      {!isOpen && showAskNotification && (
        <button
          className="ask-muki-notification"
          onClick={openChat}
          aria-label="Ask MUKI SACCO a question"
        >

          <span className="ask-muki-dot"></span>

          <span>Ask MUKI</span>

          <span className="ask-muki-arrow">›</span>

        </button>
      )}

      {/* CHAT LAUNCHER */}
      <button
        className="chat-launcher"
        onClick={() => {
          if (isOpen) {
            setIsOpen(false);
          } else {
            openChat();
          }
        }}
        aria-label={
          isOpen
            ? "Close chat"
            : "Open MUKI SACCO chat"
        }
      >

        {isOpen ? (
          <span className="launcher-close">×</span>
        ) : (
          <img
            src="/logo.png"
            alt="Chat with MUKI SACCO"
          />
        )}

      </button>

    </div>
  );
            }
