import { useEffect, useState } from "react";
import Header from "../components/Dashboard/Header";
import AddTask from "../components/Dashboard/AddTask";
import StackTitle from "../components/Dashboard/StackTitle";
import YetToStart from "../components/Dashboard/YetToStart";
import InProgress from "../components/Dashboard/InProgress";
import Completed from "../components/Dashboard/Completed";
import EditTask from "../components/Dashboard/EditTask";
import api from "../../api";
import type { GroupedTasks, Task, UserDetailsResponse } from "../../types";

const Dashboard = () => {
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [Tasks, setTasks] = useState<GroupedTasks | undefined>(undefined);
  const [taskTrigger, setTaskTrigger] = useState<boolean>(false);
  const [showEditModal, setShowEditModal] = useState<boolean>(false);
  const [editTaskData, setEditTaskData] = useState<Task | undefined>(undefined);

  useEffect(() => {
    const fetchUserDetails = async (): Promise<void> => {
      try {
        const res = await api.get<UserDetailsResponse>("/userDetails", {
          withCredentials: true,
        });
        setTasks(res.data.tasks);
      } catch (error: unknown) {
        console.log(`Error in pages/Dashboard: ${error}`);
      }
    };
    fetchUserDetails();
  }, [taskTrigger]);

  return (
    <div className="w-full relative">
      <div className="bg-white">
        <Header setShowAddModal={setShowAddModal} />
      </div>

      <div className="px-4 md:px-12 py-4 flex flex-col md:flex-row gap-6 md:gap-12 bg-zinc-100 min-h-[89vh]">
        <div className="w-full md:w-1/3 min-w-0">
          <StackTitle title={"Yet To Start"} />
          <div className="pt-2">
            {Tasks && (
              <YetToStart
                setShowEditModal={setShowEditModal}
                setEditTaskData={setEditTaskData}
                tasks={Tasks.yetToStart}
              />
            )}
          </div>
        </div>
        <div className="w-full md:w-1/3 min-w-0">
          <StackTitle title={"In Progress"} />
          <div className="pt-2">
            {Tasks && (
              <InProgress
                setShowEditModal={setShowEditModal}
                setEditTaskData={setEditTaskData}
                tasks={Tasks.inProgress}
              />
            )}
          </div>
        </div>
        <div className="w-full md:w-1/3 min-w-0">
          <StackTitle title={"Completed"} />
          <div className="pt-2">
            {Tasks && (
              <Completed
                setShowEditModal={setShowEditModal}
                setEditTaskData={setEditTaskData}
                tasks={Tasks.completed}
              />
            )}
          </div>
        </div>
      </div>

      {showAddModal && (
        <>
          <div className="w-full h-screen fixed top-0 left-0 bg-slate-700 opacity-85 z-40"></div>
          <div className="w-full h-screen fixed top-0 left-0 flex p-4 overflow-y-auto z-50">
            <AddTask
              setShowAddModal={setShowAddModal}
              setTaskTrigger={setTaskTrigger}
            />
          </div>
        </>
      )}

      {showEditModal && editTaskData && (
        <>
          <div className="w-full h-screen fixed top-0 left-0 bg-slate-700 opacity-85 z-40"></div>
          <div className="w-full h-screen fixed top-0 left-0 flex p-4 overflow-y-auto z-50">
            <EditTask
              taskData={editTaskData}
              setShowEditModal={setShowEditModal}
              setTaskTrigger={setTaskTrigger}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
