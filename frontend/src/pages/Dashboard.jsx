import { useEffect, useState } from "react";
import AddItem from "../components/AddItem";
import ItemList from "../components/ItemList";
import { useNavigate } from "react-router-dom";
import ChatPage from "../components/Chatpage";

const Dashboard = () => {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const [refreshFlag, setRefreshFlag] = useState(false);

  useEffect(() => {
    if (!currentUser) navigate("/login");
  }, [currentUser, navigate]);

  const refreshList = () => setRefreshFlag(prev => !prev);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  if (!currentUser) return null; // prevent render before redirect

  return (
    <div style={{ padding: "20px" }}>
      <h1>Lost & Found Portal</h1>
      <button onClick={handleLogout} style={{ float: "right", marginBottom: "10px",backgroundColor: "#f44336", color: "white", border: "none", padding: "10px 20px", borderRadius: "5px", cursor: "pointer" }}>
        Logout
      </button>
      <p>Welcome, {currentUser.name}</p>
      
      <AddItem onAdd={refreshList} userId={currentUser.id} />
      <ItemList refresh={refreshFlag} userId={currentUser.id} />
      <ChatPage username={currentUser.name}/>
    </div>
  );
};

export default Dashboard;
