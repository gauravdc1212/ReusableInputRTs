import { useState } from "react";
import Input from "../components/Input";

const UserForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div>
      <h1>User Form</h1>

      <Input
        label="Name"
        value={name}
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
      />

      <br />

      <Input
        label="Email"
        type="email"
        value={email}
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />

      <h3>Name: {name}</h3>
      <h3>Email: {email}</h3>
    </div>
  );
};

export default UserForm;
