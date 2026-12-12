import { useState, type ChangeEvent, type FormEvent } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api";
import type {
  ApiErrorResponse,
  ApiSuccessResponse,
  RegisterFormValues,
} from "../../types";

const Register = () => {
  const navigate = useNavigate();
  const [Values, setValues] = useState<RegisterFormValues>({
    username: "",
    email: "",
    password: "",
  });

  // utility functions
  const change = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setValues({ ...Values, [name]: value });
  };

  const register = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    try {
      const res = await api.post<ApiSuccessResponse>("/register", Values);
      alert(res.data.success);
      navigate("/login");
    } catch (error: unknown) {
      const errorMessage = axios.isAxiosError<ApiErrorResponse>(error)
        ? error.response?.data?.error || "An error occurred"
        : "An error occurred";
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
          Register with Taskify
        </h3>

        <div className="w-full mt-4">
          <form className="flex flex-col gap-4" onSubmit={register}>
            <input
              type="text"
              required
              maxLength={100}
              placeholder="username"
              className="border rounded px-4 py-1 border-slate-400 w-full outline-none"
              name="username"
              value={Values.username}
              onChange={change}
              autoComplete="username"
            />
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
              autoComplete="new-password"
            />
            <button
              type="submit"
              className="bg-blue-800 text-white font-semibold py-2 rounded hover:bg-blue-700 transition-all duration-300"
            >
              Register
            </button>
            <p className="text-center font-semibold text-gray-800">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-blue-800 underline hover:text-blue-700"
              >
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
