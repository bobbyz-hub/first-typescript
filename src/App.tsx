import './App.css';
import UserList, { User } from './components/UserList';
import Testing from "./components/testing";

// Sample users array
const users: User[] = [
  {
    id: 1,
    name: "Alice",
    age: 25,
    isActive: true,
    country: "Ghana",
    hobbies: [
      { name: "Reading", level: "intermediate" },
      { name: "Swimming", level: "beginner" },
    ],
  },
  {
    id: 2,
    name: "Bobby",
    age: 30,
    isActive: false,
    country: "Nigeria",
    hobbies: [
      { name: "Coding", level: "expert" },
      { name: "Music", level: "intermediate" },
    ],
  },
];

function App() {
  return (
    <div>
      <h1>User List</h1>
      <UserList users={users} />
      <Testing name='bobby bando' age={32} isActive={true} 
    hobbies={["coding", " music"]} country='Nigeria'/>
    </div>
  );
}

export default App;
