import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  User,
  ArrowLeft,
  Loader2,
  Eye,
  EyeOff,
} from "lucide-react";
import { register } from "../apis/apiEndpoints";
import { message } from "antd";
const RegisterPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [userType, setUserType] = useState<
    "REGULAR" | "ANALYST" | "SWIPER" | "INVESTOR"
  >("REGULAR");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log(
      "email, username, password, userType ",
      email,
      username,
      password,
      userType
    );
    const payload = {
      email,
      password,
      username,
      user_type: userType,
    };
    setLoading(true);
    register(payload)
      .then((response) => {
        if (response?.status === 201) {
          message.success("User created successfully");
          navigate("/login")
        } else if (response?.data?.error) {
          message.error(response?.data?.error);
        }
      })
      .catch((error) => {
        if (error?.response?.data?.error) {
          message.error(error?.response?.data?.error, 2);
          return;
        }
        message.error("Something went wrong", 2);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <div className="px-6 py-4 flex justify-between items-center">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>
        <div className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
          Traderate
        </div>
      </div>

      <div className="px-6 py-8 max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Create Account</h1>
          <p className="text-slate-400">Join our trading community</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm text-slate-400">Email</label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 pl-11 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500/50"
                placeholder="Enter your email"
                required
              />
              <Mail className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-400">Username</label>
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 pl-11 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500/50"
                placeholder="Choose a username"
                required
              />
              <User className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-400">Password</label>
            <div className="relative">
              <input
                type={passwordVisible ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 pl-11 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500/50"
                placeholder="Create a password"
                required
              />
              <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
              {passwordVisible ? (
                <EyeOff
                  className="w-5 h-5 text-slate-400 absolute right-4 top-3.5 cursor-pointer"
                  onClick={() => setPasswordVisible(false)}
                />
              ) : (
                <Eye
                  className="w-5 h-5 text-slate-400 absolute right-4 top-3.5 cursor-pointer"
                  onClick={() => setPasswordVisible(true)}
                />
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-400">Account Type</label>
            <div className="grid grid-cols-2 gap-2">
              {(["REGULAR", "ANALYST", "SWIPER", "INVESTOR"] as const).map(
                (type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setUserType(type)}
                    className={`py-2 px-4 rounded-lg text-sm font-medium capitalize transition-colors ${
                      userType === type
                        ? "bg-pink-500 text-white"
                        : "bg-slate-800/50 text-slate-400 hover:bg-slate-700/50"
                    }`}
                    disabled={loading}
                  >
                    {type}
                  </button>
                )
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:from-pink-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Creating Account...
              </>
            ) : (
              "Create Account"
            )}
          </button>

          <p className="text-center text-sm text-slate-400">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="text-pink-500 hover:text-pink-400 transition-colors"
            >
              Sign In
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
