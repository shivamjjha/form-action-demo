"use server"
import "server-only";

import { revalidatePath } from "next/cache"
import { addItem } from "./data"

export async function createItem(formData: FormData) {
  const name = formData.get("name") as string
  const description = formData.get("description") as string

  if (!name || !description) {
    throw new Error("Name and description are required")
  }

  // const delay = Math.random() * 2500 + 500
  // await new Promise((resolve) => setTimeout(resolve, delay))

  await addItem({ name, description })

  revalidatePath("/")
}
