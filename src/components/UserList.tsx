import React from "react";

// Union type for hobby levels
type Level = "beginner" | "intermediate" | "expert";

// Interface for a hobby
interface Hobby {
  name: string;
  level: Level;
}

// Interface for a user
export interface User {
  id: number;
  name: string;
  age: number;
  isActive: boolean;
  country: string;
  hobbies: Hobby[];
}

// Props for the UserList component
interface UserListProps {
  users: User[];
}

// Component
const UserList: React.FC<UserListProps> = ({ users }) => {
  return (
    <div>
      {users.map((user) => (
        <div
          key={user.id}
          style={{ border: "1px solid #ccc", padding: "1rem", margin: "1rem 0" }}
        >
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Age:</strong> {user.age}</p>
          <p><strong>Status:</strong> {user.isActive ? "Active" : "Inactive"}</p>
          <p><strong>Country:</strong> {user.country}</p>
          <div>
            <strong>Hobbies:</strong>
            <ul>
              {user.hobbies.map((hobby, index) => (
                <li key={index}>
                  {hobby.name} ({hobby.level})
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserList;
