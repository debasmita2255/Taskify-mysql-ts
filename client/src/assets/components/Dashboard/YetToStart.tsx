import TaskCard from "./TaskCard";
import type { TaskColumnProps } from "../../../types";

const YetToStart = ({
  setShowEditModal,
  setEditTaskData,
  tasks,
}: TaskColumnProps) => {
  return (
    <div className="flex flex-col gap-2">
      {tasks &&
        tasks.map((items, i) => (
          <TaskCard
            key={i}
            data={items}
            setShowEditModal={setShowEditModal}
            setEditTaskData={setEditTaskData}
          />
        ))}
    </div>
  );
};

export default YetToStart;
