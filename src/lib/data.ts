export type Item = {
  id: string
  name: string
  description: string
  createdAt: Date
}

const items: Item[] = [
  {
    id: "1",
    name: "Sample Item 1",
    description: "This is a sample item to demonstrate the list",
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "2",
    name: "Sample Item 2",
    description: "Another sample item with some description",
    createdAt: new Date("2024-01-02"),
  },
]

export async function getItems(): Promise<Item[]> {
  // const delay = Math.random() * 2500 + 500
  // await new Promise((resolve) => setTimeout(resolve, delay))

  return items.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
}

export function addItem(item: Omit<Item, "id" | "createdAt">): Item {
  const newItem: Item = {
    ...item,
    id: Math.random().toString(36).substr(2, 9),
    createdAt: new Date(),
  }
  items.push(newItem)
  return newItem
}
