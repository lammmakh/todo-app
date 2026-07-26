type TaskListProps = {
  tasks: string[];
  deleteTask: (index: number) => void;
};

export default function TaskList({
  tasks,
  deleteTask,
}: TaskListProps) {
  if (tasks.length === 0) {
    return <p className="text-center text-gray-500">No tasks yet</p>;
  }

  return (
    <ul className="space-y-3">
      {tasks.map((currentTask, index) => (
        <li
          key={index}
          className="flex items-center justify-between rounded-lg bg-gray-100 px-4 py-3"
        >
          <span className="text-gray-800">{currentTask}</span>

          <button
            onClick={() => deleteTask(index)}
            className="rounded bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}