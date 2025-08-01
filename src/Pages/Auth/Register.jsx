import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Register = () => {
  const { signUp, googleSignIn } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

  const passwordErrors = [
    password.length < 6 && "At least 6 characters",
    !/[A-Z]/.test(password) && "An uppercase letter",
    !/[a-z]/.test(password) && "A lowercase letter",
    !/[0-9]/.test(password) && "A number",
  ].filter(Boolean);

  const validatePassword = (pwd) => {
    if (pwd.length < 6) return "Password must be at least 6 characters.";
    if (!/[A-Z]/.test(pwd)) return "Password must contain an uppercase letter.";
    if (!/[a-z]/.test(pwd)) return "Password must contain a lowercase letter.";
    if (!/[0-9]/.test(pwd)) return "Password must contain a number.";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const pwdError = validatePassword(password);
    if (pwdError) {
      setError(pwdError);
      return;
    }
    try {
      await signUp(name, email, password, photoURL);
      toast.success('Registration Successful!');
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md animate-slide-up">
        <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input type="text" placeholder="Name" className="border p-2 rounded" required value={name} onChange={e => setName(e.target.value)} />
          <input type="email" placeholder="Email" className="border p-2 rounded" required value={email} onChange={e => setEmail(e.target.value)} />
          <input type="text" placeholder="Photo URL" className="border p-2 rounded" value={photoURL} onChange={e => setPhotoURL(e.target.value)} />
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="border p-2 rounded w-full pr-10"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              onBlur={() => setPasswordTouched(true)}
            />
            <button
              type="button"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
              onClick={() => setShowPassword((prev) => !prev)}
              tabIndex={-1}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          {((passwordTouched || password.length > 0) && passwordErrors.length > 0) && (
            <ul className="text-xs text-red-500 mb-2 pl-2 list-disc">
              {passwordErrors.map((err, idx) => (
                <li key={idx}>{err} missing</li>
              ))}
            </ul>
          )}
          <button type="submit" className="bg-green-500 text-white py-2 rounded hover:bg-green-600 transition">Register</button>
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </form>
        <button
          type="button"
          className="mt-4 w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition flex items-center justify-center gap-2"
          onClick={async () => { try { await googleSignIn(); navigate('/'); } catch (err) { setError(err.message); } }}
        >
          <img src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Logo_2013_Google.png" alt="Google" className="w-5 h-5" />
          Continue with Google
        </button>
        <div className="mt-4 text-center">
          <span>Already have an account? </span>
          <Link to="/login" className="text-blue-500">Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
