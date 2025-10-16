import React, { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../lib/store";
import { Mail, Lock, ArrowLeft, Eye, EyeOff } from "lucide-react";
import axios, { Axios } from "axios";

// import { login } from "../apis/apiEndpoints";
import { message, Spin } from "antd";
import { AxiosError } from "axios";
import { Loader2 } from "lucide-react";
import { googleLogin } from "../apis/apiEndpoints";
const LoginPage = () => {
  const navigate = useNavigate();
  // const { actions, loading, error, isAuthenticated } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const { login } = useAuthStore((state) => state.actions);
  // const [loading, setLoading] = useState(false);
  const handleLogin = async () => {
    const payload = {
      email,
      password,
    };
    try {
      setLoading(true);
      // const response = await axios.post(
      //   "http://localhost:5000/api/login",
      //   payload
      // );
      const response = await login(payload);
      // if (response.status === 200) {
      //   message.success("Login Successfull");
      //   localStorage.setItem("token", response.data.data.token);
      //   // navigate("/dashboard");
      // }
      console.log("res ", response);
    } catch (err) {
      const error = err as AxiosError<{ error: string }>;

      if (error.response?.data?.error) {
        message.error(error.response.data.error);
        return;
      }
      message.error("Something went wrong, try again");
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterClick = () => {
    navigate("/register");
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <Spin spinning={loading}>
      <div className="min-h-screen bg-slate-900 text-white">
        <div className="px-6 py-4 flex justify-between items-center">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <div className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            Traderate
          </div>
        </div>

        <div className="px-6 py-8 max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
            <p className="text-slate-400">Sign in to continue trading</p>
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
              <label className="text-sm text-slate-400">Password</label>
              <div className="relative">
                <input
                  type={passwordVisible ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 pl-11 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500/50"
                  placeholder="Enter your password"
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

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleLogin}>
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
            <div className="mt-4 flex justify-center">
              <span className="text-sm font-medium text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
                Don't have an account?
              </span>
              <div
                className="ml-1 text-sm cursor-pointer font-medium text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90 transition-opacity"
                onClick={handleRegisterClick}
              >
                Register
              </div>
            </div>
            <div className="relative text-center pt-4 pb-1 border-b border-white w-full text-slate-400 text-sm">
              or
            </div>
            <GoogleLogin
              onSuccess={async (credentialResponse) => {
                const token = credentialResponse.credential;
                if (!token) {
                  console.log("token not found");
                  message.error("Something went wrong while login");
                  return;
                }
                const payload = {
                  token,
                };
                googleLogin(payload)
                  .then((response) => {
                    if (response?.status === 200) {
                      message.success("User logged in successfully");
                      localStorage.setItem("token", response.data.token);
                      navigate("/");
                    } else if (response?.data?.error) {
                      message.error(response?.data?.error);
                    }
                  })
                  .catch((error: AxiosError) => {
                    message.error("Something went wrong", 2);
                  })
                  .finally(() => {
                    setLoading(false);
                  });
                // const token = credentialResponse.credential;
                // console.log("token ", token);
                // try {
                //   const res = await axios.post(
                //     "http://localhost:5000/api/google",
                //     {
                //       token,
                //     }
                //   );

                //   // Save the JWT or user info from backend
                //   console.log(res.data);

                //   // Example: localStorage.setItem('token', res.data.token);
                // } catch (err) {
                //   console.error("Google login failed:", err);
                // }
              }}
              onError={() => {
                console.log("Google login failed");
              }}
              // useOneTap
            />
          </form>
        </div>
      </div>
    </Spin>
  );
};

export default LoginPage;
