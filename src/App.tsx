import { useState } from "react";
import { Checkbox, Field, Input, Label } from "@headlessui/react";

function App() {
  const [enabled, setEnabled] = useState(true);
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <p className="mt-1 text-sm text-slate-500">
          Minimum reproduction with Vite, React, Tailwind CSS, and Headless UI
          2.2.9.
        </p>
        <form onSubmit={(e) => e.preventDefault()}>
          <Field className="mt-6 flex flex-col gap-1">
            <Label className="text-sm font-medium text-slate-700">Email</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="rounded-md border-none bg-white px-3 py-2 text-sm text-slate-900 ring-1 ring-slate-300 ring-inset placeholder:text-slate-400 focus:outline-none data-focus:outline-2 data-focus:outline-offset-2 data-focus:outline-indigo-600"
            />
          </Field>
          <Field className="mt-6 flex items-center gap-3">
            <Checkbox
              checked={enabled}
              onChange={setEnabled}
              className="group size-6 rounded-md bg-white p-1 ring-1 ring-slate-300 ring-inset data-checked:bg-indigo-600 data-checked:ring-indigo-600 focus:outline-none data-focus:outline-2 data-focus:outline-offset-2 data-focus:outline-indigo-600"
            >
              <svg
                className="stroke-white opacity-0 group-data-checked:opacity-100"
                viewBox="0 0 14 14"
                fill="none"
              >
                <path
                  d="M3 8L6 11L11 3.5"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Checkbox>
            <Label className="text-sm text-slate-700 select-none">
              Enable notifications
            </Label>
          </Field>
        </form>

        <p className="mt-4 text-xs text-slate-400">
          Email: {email || "(empty)"} · State:{" "}
          {enabled ? "checked" : "unchecked"}
        </p>
      </div>
    </div>
  );
}

export default App;
