function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <h2>Not Found User</h2>;
  }

  return (
    <div className="Dashboard">
      <h2>
        እንኳን ወደ ወልቂጤ ዩኒቨርሲቲ ግቢ ጉባዬ በሰላም መጡ {user.fullName}
      </h2>

      <p>ሙሉ ስም: {user.fullName}</p>
      <p>የክርስትና ስም: {user.christianName}</p>
      <p>ስልክ ቁጥር: {user.phone}</p>
    </div>
  );
}

export default Dashboard;