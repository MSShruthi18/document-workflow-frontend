import React, { useState } from "react";
import Login from "./pages/Login";
import UploadDocument from "./pages/UploadDocument";
import AdminDocuments from "./pages/AdminDocuments";
import Navbar from "./components/Navbar";

function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return <Login setUser={setUser} />;
  }

  const logout = () => setUser(null);

  return (
    <div>
      <Navbar user={user} logout={logout} />
      <div className="container mt-4">
        {user.role === "USER" && <UploadDocument user={user} />}
        {user.role === "ADMIN" && <AdminDocuments />}
      </div>
    </div>
  );
}

export default App;