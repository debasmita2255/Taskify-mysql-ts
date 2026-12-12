import type { Dispatch, MouseEvent, SetStateAction } from "react";
import type { Task } from "../../../types";

interface TaskCardProps {
  data: Task;
  setShowEditModal: Dispatch<SetStateAction<boolean>>;
  setEditTaskData: Dispatch<SetStateAction<Task | undefined>>;
}

const TaskCard = ({
  data,
  setShowEditModal,
  setEditTaskData,
}: TaskCardProps) => {
  let colorClasses = "text-red-500 bg-red-100";

  if (data.priority === "low") {
    colorClasses = "text-green-500 bg-green-100";
  } else if (data.priority === "medium") {
    colorClasses = "text-yellow-500 bg-yellow-100";
  }

  const displayEditModal = (
    e: MouseEvent<HTMLButtonElement>,
    task: Task,
  ): void => {
    e.preventDefault();
    setEditTaskData(task);
    setShowEditModal(true);
  };

  return (
    <button
      className="bg-white rounded my-2 px-4 w-full min-w-0 overflow-hidden py-2 hover:shadow transition-all duration-300 text-start"
      onClick={(event) => displayEditModal(event, data)}
    >
      <div className="flex items-start justify-between gap-2 min-w-0">
        <h1 className="min-w-0 flex-1 text-start wrap-anywhere">{data.title}</h1>

        <div className={`shrink-0 text-sm px-2 py-1 rounded ${colorClasses}`}>
          <p>{data.priority}</p>
        </div>
      </div>
      <hr className="my-2" />
      <p className="text-sm text-zinc-500 text-start wrap-anywhere">
        {data.description}
      </p>
    </button>
  );
};

export default TaskCard;
