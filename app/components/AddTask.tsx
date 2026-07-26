type AddTaskProps = {
  task: string;
  setTask: (value: string) => void;
  addTask: () => void;
};

export default function AddTask({
  task,
  setTask,
  addTask,
}: AddTaskProps) {
  return (
    <div className="mb-6 flex gap-2">
      <input
        type="text"
        value={task}
        onChange={(event) => setTask(event.target.value)}
        placeholder="Enter a new task"
        className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-black outline-none focus:border-blue-500"
      />

      <button
        onClick={addTask}
        className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
      >
        Add
      </button>
    </div>
  );
}