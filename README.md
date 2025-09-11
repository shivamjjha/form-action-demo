# Form Actions Demo

Simple Next.js App Router demo showcasing server actions with form submission and route revalidation.

## Pages

- `/` - List of items, Form to add new items

## Run

```bash
npm run dev
```

The cool thing about this is it submits the form and updated the page in __one__ request! Pretty Cool

See
- [Handle form submission with a Server Function](https://react.dev/reference/react-dom/components/form#handle-form-submission-with-a-server-function)
- [Server Actions and behaviors](https://nextjs.org/docs/14/app/building-your-application/data-fetching/server-actions-and-mutations?utm_source=chatgpt.com#behavior)


## Note
On refreshing the page, the data goes away right now, because it is not persisted. But the data is actually added by a server action 
