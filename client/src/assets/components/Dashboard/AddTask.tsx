import {
  useState,
  type ChangeEvent,
  type Dispatch,
  type MouseEvent,
  type SetStateAction,
} from "react";
import axios from "axios";
import api from "../../../api";
import type {
  ApiErrorResponse,
  ApiSuccessResponse,
  TaskFormValues,
} from "../../../types";

interface AddTaskProps {
  setShowAddModal: Dispatch<SetStateAction<boolean>>;
  setTaskTrigger: Dispatch<SetStateAction<boolean>>;
}

const AddTask = ({ setShowAddModal, setTaskTrigger }: AddTaskProps) => {
  // Values is an object that handles all input fields
  const [Values, setValues] = useState<TaskFormValues>({
    title: "",
    description: "",
    priority: "low",
    status: "yetToStart",
  });

  // universal input change function
  const change = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ): void => {
    const { name, value } = e.target;
    setValues({ ...Values, [name]: value });
  };

  const addTask = async (e: MouseEvent<HTMLButtonElement>): Promise<void> => {
    e.preventDefault();
    try {
      const res = await api.post<ApiSuccessResponse>(
        "/addTask",
        Values,
        { withCredentials: true },
        // ensures that the user's secret authentication cookie is sent along with the task, so the backend knows who is adding the task.
      );

      alert(res.data.success);

      setValues({
        title: "",
        description: "",
        priority: "low",
        status: "yetToStart",
      });

      setTaskTrigger((prev) => !prev);
    } catch (error: unknown) {
      const errorMessage = axios.isAxiosError<ApiErrorResponse>(error)
        ? error.response?.data?.error || "An error occurred"
        : "An error occurred";
      alert(errorMessage);
    }
  };

  return (
    <div className="m-auto bg-white rounded px-4 py-4 w-[90%] md:w-[60%] lg:w-[40%]">
      <h1 className="text-center font-semibold text-xl">Add Task</h1>
      <hr className="mb-4 mt-2" />
      <form className="flex flex-col gap-4">
        <input
          type="text"
          className="border px-2 py-1 rounded border-zinc-300 outline-none"
          placeholder="Title"
          name="title"
          maxLength={255}
          value={Values.title}
          onChange={change}
        />

        <div className="flex items-center gap-4">
          <div className="w-full">
            <label htmlFor="add-task-priority" className="block mb-2">
              Select Priority
            </label>
            <select
              name="priority"
              id="add-task-priority"
              className="border px-2 py-1 rounded border-zinc-300 outline-none w-full"
              value={Values.priority}
              onChange={change}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="w-full">
            <label htmlFor="add-task-status" className="block mb-2">
              Select Status
            </label>
            <select
              name="status"
              id="add-task-status"
              className="border px-2 py-1 rounded border-zinc-300 outline-none w-full"
              value={Values.status}
              onChange={change}
            >
              <option value="yetToStart">Yet To Start</option>
              <option value="inProgress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        <textarea
          name="description"
          id="add-task-description"
          placeholder="Description"
          className="border px-2 py-1 rounded border-zinc-300 outline-none h-[25vh]"
          value={Values.description}
          onChange={change}
        ></textarea>

        <div className="flex items-center gap-4">
          <button
            type="submit"
            className="w-full bg-blue-800 py-2 hover:bg-blue-700 transition-all duration-300 text-white rounded"
            onClick={addTask}
          >
            Add Task{" "}
          </button>

          <button
            type="button"
            className="w-full border border-black py-2 hover:bg-zinc-100 transition-all duration-300 rounded"
            onClick={() => setShowAddModal(false)}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTask;
