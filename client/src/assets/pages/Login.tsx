import { useState, type ChangeEvent, type FormEvent } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api";
import type {
  ApiErrorResponse,
  ApiSuccessResponse,
  LoginFormValues,
} from "../../types";

const Login = () => {
  const navigate = useNavigate();
  const [Values, setValues] = useState<LoginFormValues>({
    email: "",
    password: "",
  });

  // utility functions
  const change = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setValues({ ...Values, [name]: value });
  };

  const login = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    try {
      const res = await api.post<ApiSuccessResponse>("/login", Values, {
        withCredentials: true,
      });
      localStorage.setItem("userLoggedIn", "yes");
      alert(res.data.success);
      navigate("/dashboard");
    } catch (error: unknown) {
      const errorMessage = axios.isAxiosError<ApiErrorResponse>(error)
        ? error.response?.data?.error || "Network/CORS Error"
        : "Network/CORS Error";
      alert(`Error: ${errorMessage}`);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="w-[90vw] sm:w-[70vw] md:w-[50vw] lg:w-[30vw]">
        <h1 className="text-3xl font-bold text-center mb-1 text-blue-800">
          Taskify
        </h1>
        <h3 className="text-center font-semibold text-slate-600">
          Login with Taskify
        </h3>

        <div className="w-full mt-4">
          <form className="flex flex-col gap-4" onSubmit={login}>
            <input
              type="email"
              required
              maxLength={255}
              placeholder="email"
              className="border rounded px-4 py-1 border-slate-400 w-full outline-none"
              name="email"
              value={Values.email}
              onChange={change}
              autoComplete="email"
            />
            <input
              type="password"
              required
              placeholder="password"
              className="border rounded px-4 py-1 border-slate-400 w-full outline-none"
              name="password"
              value={Values.password}
              onChange={change}
              autoComplete="current-password"
            />
            <button
              className="bg-blue-800 text-white font-semibold py-2 rounded hover:bg-blue-700 transition-all duration-300"
              type="submit"
            >
              Login
            </button>
            <p className="text-center font-semibold text-gray-800">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-blue-800 underline hover:text-blue-700"
              >
                SignUp
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
