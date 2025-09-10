import React from "react";
import { useParams } from "react-router-dom";

export default function UserDetail() {
  const { id } = useParams();

  const users = [
    { id: 1, name: "Nguyễn Văn A", email: "nva@gmail.com", address: "Hà Nội" },
    { id: 2, name: "Nguyễn Văn B", email: "nvb@gmail.com", address: "Hà Nam" },
    { id: 3, name: "Nguyễn Văn C", email: "nvc@gmail.com", address: "Ninh Bình" },
  ];

  const user = users.find((u) => u.id === Number(id));

  if (!user)
    return <h2 style={{ textAlign: "center" }}>User not found</h2>;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          border: "1px solid #ccc",
          padding: "20px",
          width: "300px",
          textAlign: "left",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Thông tin chi tiết </h2>
        <p>Id: {user.id}</p>
        <p>UserName: {user.name}</p>
        <p>Email: {user.email}</p>
        <p>Address: {user.address}</p>
      </div>
    </div>
  );
}
