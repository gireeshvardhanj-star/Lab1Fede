import UserCard from "./components/UserCard.jsx";
import { InfoPanel } from "./components/InfoPanel.jsx";

const App = () => {
  const user = {
    name: "Gireesh Vardhan",
    email: "gireesh.vardhan@example.com",
    role: "Designer",
    status: "Active",
  };
  const user2 = {
    name: "Sarath Kumar",
    email: "sarath.kumar@example.com",
    role: "Developer",
    status: "Inactive",
  };
  const user3 = {
    name: "Sandeep",
    email: "sandeep@example.com",
    role: "Manager",
    status: "Active",
  };

  return (
    <div>
      <h1>User Dashboard</h1>
      <UserCard name={user.name} email={user.email} />
      <InfoPanel role={user.role} status={user.status} />
    </div>
  );
};

export default App;
