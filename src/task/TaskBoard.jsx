import { useState } from "react";
import AddTaskModal from "../components/AddTaskModal";
import SearchTask from "../components/SearchTask";
import TaskAction from "../components/TaskAction";
import TaskList from "../components/TaskList";
const defaultTask = {
  id: crypto.randomUUID(),
  title: "Learn React",
  description:
    "React makes it painless to create interactive UIs. Design simple views for each state in your",
  tags: ["web", "python", "app"],
  priority: "High",
  isFaviourite: false,
};
const TaskBoard = () => {
  const [tasks, setTasks] = useState([defaultTask]);
  const [showAddModal, setShowAddModal] = useState(false);
  function handleAddTask(e, task) {
    e.preventDefault();
    console.log("Adding a task", task);
  }
  return (
    <section className="mb-20" id="tasks">
      {showAddModal && <AddTaskModal onSave={handleAddTask} />}
      <div className="container mx-auto">
        <SearchTask />
        <div className="rounded-xl border border-[rgba(206,206,206,0.12)] bg-[#1D212B] px-6 py-8 md:px-9 md:py-16">
          <TaskAction onAddClick={() => setShowAddModal(true)} />
          <TaskList tasks={tasks} />
        </div>
      </div>
    </section>
  );
};

export default TaskBoard;
