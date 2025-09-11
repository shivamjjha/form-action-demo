import * as fs from "fs/promises"
import path from "path"

export type Item = {
  id: string
  name: string
  description: string
  createdAt: string
}
const FILE_PATH = path.join("src", "lib", "data.json")

async function getItems_(): Promise<Item[]> {
  const data = await fs.readFile(FILE_PATH, { encoding: "utf-8" });
  return JSON.parse(data);
}

export async function getItems(): Promise<Item[]> {
  const items = await getItems_();
  return items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export async function addItem(item: Omit<Item, "id" | "createdAt">): Promise<Item> {
  const items = await getItems_();
  const newItem: Item = {
    ...item,
    id: Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString(),
  }
  items.push(newItem);
  await fs.writeFile(FILE_PATH, JSON.stringify(items), { encoding: "utf-8" });

  return newItem
}
