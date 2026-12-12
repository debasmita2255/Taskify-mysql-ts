import type { Dispatch, SetStateAction } from "react";
import { IoLogOutOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import api from "../../../api";
import type { ApiSuccessResponse } from "../../../types";

interface HeaderProps {
  setShowAddModal: Dispatch<SetStateAction<boolean>>;
}

const Header = ({ setShowAddModal }: HeaderProps) => {
  const navigate = useNavigate();

  const logout = async (): Promise<void> => {
    try {
      const res = await api.post<ApiSuccessResponse>(
        "/logout",
        {},
        { withCredentials: true },
      );
      alert(res.data.success);
      localStorage.removeItem("userLoggedIn");
      navigate("/login");
    } catch (error: unknown) {
      console.log(error);
      navigate("/login");
    }
  };

  return (
    <div className="flex px-4 md:px-12 py-4 items-center justify-between border-b">
      <div>
        <h1 className="text-2xl text-blue-800 font-semibold">Taskify</h1>
      </div>
      <div className="flex items-center gap-4 md:gap-8">
        <button
          type="button"
          className="hover:text-blue-800 transition-all duration-300"
          onClick={() => setShowAddModal(true)}
        >
          Add Task
        </button>
        <button
          type="button"
          aria-label="Logout"
          title="Logout"
          className="text-2xl hover:text-red-600 transition-all duration-300"
          onClick={logout}
        >
          <IoLogOutOutline />
        </button>
      </div>
    </div>
  );
};

export default Header;
