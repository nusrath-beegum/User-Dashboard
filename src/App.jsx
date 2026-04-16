import { useState } from "react";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [inputName, setInputName] = useState("");
  const [userName, setUserName] = useState("");
  const [users, setUsers] = useState([]);

  const handleLogin = () => {
    if (inputName.trim() === "") return;
    setUserName(inputName);
    setIsLoggedIn(true);
    setInputName("");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName("");
  };

  const handleAddUser = () => {
    if (inputName.trim() === "") return;
    setUsers([...users, inputName]);
    setInputName("");
  };

  return (
    <div className="container">
      <div style={{ padding: "20px" }}>
        {!isLoggedIn ? (
          <>
            <h2>Please Login</h2>
            <input
              type="text"
              placeholder="Enter name"
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
            />
            <button onClick={handleLogin}>Login</button>
          </>
        ) : (
          <>
            <h2>Welcome {userName}</h2>
            <button className="logout" onClick={handleLogout}>
              Logout
            </button>

            <hr />
            <div className="add-user-section">
              <input
                type="text"
                placeholder="Enter name"
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
              />
              <button onClick={handleAddUser}>Add User</button>
            </div>

            {users.length === 0 ? (
              <p>No users added</p>
            ) : (
              users.map((user, index) => (
                <p key={index} className="user-item">
                  Hello {user}
                </p>
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
