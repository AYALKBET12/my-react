import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("user"));

  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!storedUser) {
      alert("ተመዝጋቢ የለም!");
      return;
    }

    if (name === storedUser.fullName) {
      alert("እንኳን ደህና መጡ!");
      navigate("/dashboard");
    } else {
      alert("ስም አልተገኘም!");
    }
  };

  return (
    <div>
      <h2>Login Page</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="ሙሉ ስም ያስገቡ"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button type="submit">ግባ</button>
      </form>
    </div>
  );
}

export default Login;