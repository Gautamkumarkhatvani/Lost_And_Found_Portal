import React, { useState, useEffect, useRef } from "react";
import io from "socket.io-client";
import axios from "axios";

const socket = io("http://localhost:5000");

function ChatPage({ username }) {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const messagesEndRef = useRef(null);

  // Load existing messages
  useEffect(() => {
    axios.get("http://localhost:5000/api/messages")
      .then(res => setChat(res.data))
      .catch(err => console.error(err));
  }, []);

  // Listen for new messages
  useEffect(() => {
    socket.on("receiveMessage", (data) => setChat(prev => [...prev, data]));
    return () => socket.off("receiveMessage");
  }, []);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const sendMessage = (e) => {
    console.log("button clicked",message,username)
    e.preventDefault()
    if (!message || !username) return;
    const msg = { sender: username, text: message };
    console.log(msg);
    socket.emit("sendMessage", msg);
    setMessage("");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto" }}>
      <h2>💬 Group Chat</h2>
      <div style={{ border: "1px solid #ccc", height: "400px", overflowY: "scroll", padding: "10px", borderRadius: "10px", background: "#f0f0f0" }}>
        {chat.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.sender === username ? "flex-end" : "flex-start", marginBottom: "8px" }}>
            <div style={{ background: m.sender === username ? "#DCF8C6" : "#FFF", padding: "10px 15px", borderRadius: "20px", maxWidth: "70%" }}>
              <b>{m.sender}</b>
              <p style={{ margin: 0 }}>{m.text}</p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div style={{ display: "flex", marginTop: "10px" }}>
        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ flex: 1, padding: "10px", borderRadius: "20px", border: "1px solid #ccc" }}
          onKeyPress={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          style={{ marginLeft: "5px", padding: "10px 20px", borderRadius: "20px", background: "#128C7E", color: "#fff", border: "none" }}
        >
          send
        </button>
      </div>
    </div>
  );
}

export default ChatPage;
