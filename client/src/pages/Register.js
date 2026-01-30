import { useState } from "react";
import { auth } from "../firebase";

import {
  createUserWithEmailAndPassword,
  sendEmailVerification
} from "firebase/auth";

import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const registerUser = async () => {
    const userCred = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await sendEmailVerification(userCred.user);

    alert("Verification Email Sent. Please Verify First!");
    nav("/");
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="p-6 shadow-lg rounded w-96">
        <h2 className="text-2xl font-bold mb-4">Register</h2>

        <input
          className="border p-2 w-full mb-3"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-3"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="bg-blue-600 text-white p-2 w-full rounded"
          onClick={registerUser}
        >
          Signup
        </button>
      </div>
    </div>
  );
}
