// lib/storage.ts
import { LifeEvent } from "@/types";

const KEY = "life_events";

export const getEvents = (): LifeEvent[] => {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(KEY) || "[]");
};

export const saveEvents = (events: LifeEvent[]) => {
  localStorage.setItem(KEY, JSON.stringify(events));
};