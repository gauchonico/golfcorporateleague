"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { deleteEventAction } from "@/app/admin/(panel)/tournaments/actions";

export function EventDeleteButton({ id, name, hasResults }: { id: string; name: string; hasResults: boolean }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="grid h-9 w-9 place-items-center rounded-full text-stone hover:bg-red-50 hover:text-red-700"
        aria-label={`Delete ${name}`}
      >
        <Trash2 size={16} />
      </button>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-2 text-sm" role="group" aria-label={`Confirm deleting ${name}`}>
      <span className="text-red-800">{hasResults ? "Delete event and its results?" : "Delete this event?"}</span>
      <button
        type="button"
        disabled={pending}
        className="rounded-full bg-red-700 px-3 py-1.5 font-semibold text-white hover:bg-red-800"
        onClick={() =>
          start(async () => {
            const r = await deleteEventAction(id);
            if (r.ok) router.refresh();
            else setError(r.message);
          })
        }
      >
        {pending ? "Deleting…" : "Delete"}
      </button>
      <button type="button" className="font-medium text-stone hover:underline" onClick={() => setConfirming(false)}>
        Cancel
      </button>
      {error && <span className="w-full text-right text-red-800">{error}</span>}
    </div>
  );
}
