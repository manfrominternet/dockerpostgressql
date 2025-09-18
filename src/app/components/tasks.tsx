import React from "react";
import Form from "next/form";
import { addTask, getTasks } from "../actions";

export default async function Tasks() {
  // Call the function and await the result
  const tasks = await getTasks();

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-2xl font-bold">Tasks</h1>

      <ul className="list-disc pl-5">
        {tasks.map((task) => (
          <li key={task.id}>{task.title}</li>
        ))}
      </ul>

      <Form action={addTask} className="flex gap-2">
        <input
          name="query"
          className="border p-2 rounded"
          placeholder="Add tasks..."
        />
        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition"
        >
          Submit
        </button>
      </Form>
    </div>
  );
}
