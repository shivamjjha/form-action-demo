import Link from "next/link"
import { getItems } from "@/lib/data"
import { Suspense } from "react"
import { SubmitButton } from "./submit-btn"
import { createItem } from "@/lib/actions"

function ItemsLoading() {
  return (
    <div className="space-y-2">
      <div className="border p-3 rounded animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-full mb-1"></div>
        <div className="h-3 bg-gray-200 rounded w-1/4"></div>
      </div>
      <div className="border p-3 rounded animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-2/3 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-full mb-1"></div>
        <div className="h-3 bg-gray-200 rounded w-1/3"></div>
      </div>
    </div>
  )
}

async function ItemsList() {
  const items = await getItems()

  return (
    <div>
      {items.length === 0 ? (
        <p>No items yet</p>
      ) : (
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.id} className="border p-3 rounded">
              <h3 className="font-medium">{item.name}</h3>
              <p className="text-sm text-gray-600">{item.description}</p>
              <p className="text-xs text-gray-400">Added {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ""}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="p-4">
      <Suspense fallback={<ItemsLoading />}>
        <ItemsList />
        <div className="mt-10 border-t pt-6">
          <AddItemPage />
        </div>
      </Suspense>
    </div>
  )
}

function AddItemPage() {
  return (
    <div className="">
      <form action={createItem} className="space-y-4 max-w-md">
        <div>
          <label htmlFor="name" className="block text-sm font-medium">
            Name
          </label>
          <input id="name" name="name" type="text" required className="w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium">
            Description
          </label>
          <textarea id="description" name="description" required rows={3} className="w-full border rounded px-3 py-2" />
        </div>

        <div className="flex gap-2">
          <SubmitButton />
          <Link href="/" className="border px-4 py-2 rounded">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}