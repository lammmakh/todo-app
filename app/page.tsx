"use client";
import axios from "axios";

import { useEffect, useState } from "react";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";

export default function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTasks() {
      try {
        setLoading(true);
        setError("");

     const response = await axios.get(
  "https://jsonplaceholder.typicode.com/todos?_limit=5"
);

const data = response.data;
       

        const taskTitles = data.map(
          (item: { title: string }) => item.title
        );

        setTasks(taskTitles);
      } catch (error) {
        setError("An error occurred while loading tasks");
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, []);

  function addTask() {
    if (task.trim() === "") {
      return;
    }

    setTasks([...tasks, task]);
    setTask("");
  }

  function deleteTask(index: number) {
    const updatedTasks = tasks.filter(
      (_, taskIndex) => taskIndex !== index
    );

    setTasks(updatedTasks);
  }

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-xl rounded-xl bg-white p-6 shadow">
        <h1 className="mb-6 text-center text-3xl font-bold text-gray-800">
          Todo App
        </h1>

        <AddTask
          task={task}
          setTask={setTask}
          addTask={addTask}
        />

        {loading && (
          <p className="text-center text-blue-600">
            Loading tasks...
          </p>
        )}

        {error && (
          <p className="text-center text-red-600">
            {error}
          </p>
        )}

        {!loading && !error && (
          <TaskList
            tasks={tasks}
            deleteTask={deleteTask}
          />
        )}
      </div>
    </main>
  );
}