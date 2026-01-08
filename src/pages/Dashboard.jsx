import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import "./Page.css";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);   // 🔥 Firebase logout
    navigate("/login");   // go back to login
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <h2>Dashboard</h2>

        <p>Welcome, {auth.currentUser?.email}</p>

        <button onClick={() => navigate("/chat")}>
          Open Chat
        </button>

        <button
          className="secondary"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;