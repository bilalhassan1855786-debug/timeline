"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { LifeEvent } from "@/types";
import { getEvents, saveEvents } from "@/lib/storage";

export default function Timeline() {
  const [events, setEvents] = useState<LifeEvent[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const stored = getEvents();
    setEvents(stored);
  }, []);

  const handleDelete = (id: string) => {
    const updated = events.filter((e) => e.id !== id);
    setEvents(updated);
    saveEvents(updated);
  };

  return (
    <div>
      <Navbar />

      <div className="max-w-3xl mx-auto p-6">
        <h2 className="text-3xl font-bold mb-6">Your Timeline</h2>

        <div className="space-y-4">
          {events
            .sort((a, b) => a.year - b.year)
            .map((event) => (
              <div
                key={event.id}
                className="border rounded-xl p-4 shadow"
              >
                {/* HEADER */}
                <div
                  className="flex justify-between cursor-pointer"
                  onClick={() =>
                    setActiveId(
                      activeId === event.id ? null : event.id
                    )
                  }
                >
                  <h3 className="font-bold">
                    {event.year} - {event.title}
                  </h3>
                  <span>
                    {activeId === event.id ? "▲" : "▼"}
                  </span>
                </div>

                {/* DETAILS */}
                {activeId === event.id && (
                  <div className="mt-3 text-gray-600">
                    <p>{event.description}</p>

                    {/* IMAGE */}
                    {event.image && (
                      <img
                        src={event.image}
                        alt="event"
                        className="mt-3 rounded-lg w-full"
                      />
                    )}

                    {/* VIDEO */}
                    {event.video && (
                      <video
                        src={event.video}
                        controls
                        className="mt-3 w-full rounded-lg"
                      />
                    )}

                    <button
                      onClick={() => handleDelete(event.id)}
                      className="mt-3 bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}