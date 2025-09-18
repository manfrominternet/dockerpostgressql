"use server";

import { getPrisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
const prisma = getPrisma();
// Add a new task from form data
export async function addTask(formData: FormData) {
  // Extract the title from the submitted FormData
  const title = formData.get("query")?.toString().trim();

  if (!title) {
    throw new Error("Title is required");
  }
  console.log(prisma, title, "supposed undefined");
  //Create the task in the database
  await prisma.task.create({
    data: { title },
  });

  // Revalidate the page so the new task appears
  revalidatePath("/");
}

// Fetch all tasks
export async function getTasks() {
  // if (prisma.task) {
  //   return prisma.task.findMany({
  //     orderBy: { createdAt: "desc" },
  //   });
  // } else {
  //   return [];
  // }
  return [];
}
