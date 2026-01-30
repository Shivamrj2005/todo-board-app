import { useState } from "react";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const loginUser = async () => {
    const userCred = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    if (!userCred.user.emailVerified) {
      alert("Please verify your email first!");
      return;
    }

    nav("/dashboard");
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="p-6 shadow-lg rounded w-96">
        <h2 className="text-2xl font-bold mb-4">Login</h2>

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
          className="bg-green-600 text-white p-2 w-full rounded"
          onClick={loginUser}
        >
          Login
        </button>

        <p className="mt-3 text-sm">
          New user?{" "}
          <Link className="text-blue-600" to="/register">
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
}
