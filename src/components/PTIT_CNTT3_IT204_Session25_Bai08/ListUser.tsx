import React from "react";
import { useNavigate } from "react-router-dom";

export default function ListUser() {
  const navigate = useNavigate();

  const users = [
    { id: 1, name: "Nguyễn Văn A", email: "nva@gmail.com", address: "Hà Nội" },
    { id: 2, name: "Nguyễn Văn B", email: "nvb@gmail.com", address: "Hà Nam" },
    { id: 3, name: "Nguyễn Văn C", email: "nvc@gmail.com", address: "Ninh Bình" },
  ];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",  
        alignItems: "center",      
        gap: "20px",
        margin: "20px",
        flexWrap: "wrap",     
      }}
    >
      {users.map((user) => (
        <div
          key={user.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            width: "200px",
            textAlign: "left",
          }}
        >
          <p>Id: {user.id}</p>
          <p>UserName: {user.name}</p>
          <p>Email: {user.email}</p>
          <p>Address: {user.address}</p>
          <button onClick={() => navigate(`/user/${user.id}`)}>Xem chi tiết</button>
        </div>
      ))}
    </div>
  );
}
