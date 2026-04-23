"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { getEvents, saveEvents } from "@/lib/storage";
import { uploadFile } from "@/lib/upload";
import { LifeEvent } from "@/types";

export default function Create() {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [description, setDescription] = useState("");

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);

  // DRAG HANDLER
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    const file = e.dataTransfer.files[0];
    if (!file) return;

    if (file.type.startsWith("image")) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    } else if (file.type.startsWith("video")) {
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    if (!title || !year) {
      alert("Title aur Year required hain");
      return;
    }

    setLoading(true);

    try {
      let imageUrl = "";
      let videoUrl = "";

      if (imageFile) {
        imageUrl = await uploadFile(imageFile);
      }

      if (videoFile) {
        videoUrl = await uploadFile(videoFile);
      }

      const newEvent: LifeEvent = {
        id: Date.now().toString(),
        title,
        year: Number(year),
        description,
        image: imageUrl || undefined,
        video: videoUrl || undefined,
      };

      const events = getEvents();
      saveEvents([...events, newEvent]);

      alert("Event saved!");

      // reset
      setTitle("");
      setYear("");
      setDescription("");
      setImageFile(null);
      setVideoFile(null);
      setImagePreview(null);
      setVideoPreview(null);
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    }

    setLoading(false);
  };

  return (
    <div>
      <Navbar />

      <div className="max-w-xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">Add Life Event</h2>

        <input
          className="w-full border p-2 mb-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          className="w-full border p-2 mb-2"
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />

        <textarea
          className="w-full border p-2 mb-2"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* DRAG & DROP AREA */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          className="border-2 border-dashed p-6 text-center mb-3 cursor-pointer"
        >
          Drag & Drop Image or Video Here
        </div>

        {/* IMAGE PREVIEW */}
        {imagePreview && (
          <img
            src={imagePreview}
            className="mb-3 rounded-lg"
          />
        )}

        {/* VIDEO PREVIEW */}
        {videoPreview && (
          <video
            src={videoPreview}
            controls
            className="mb-3 rounded-lg"
          />
        )}

        {/* FILE INPUTS (fallback) */}
        <input
          type="file"
          accept="image/*"
          className="mb-2"
          onChange={(e) => {
            if (e.target.files?.[0]) {
              const file = e.target.files[0];
              setImageFile(file);
              setImagePreview(URL.createObjectURL(file));
            }
          }}
        />

        <input
          type="file"
          accept="video/*"
          className="mb-2"
          onChange={(e) => {
            if (e.target.files?.[0]) {
              const file = e.target.files[0];
              setVideoFile(file);
              setVideoPreview(URL.createObjectURL(file));
            }
          }}
        />

        <button
          onClick={handleSave}
          disabled={loading}
          className="bg-black text-white px-4 py-2 rounded"
        >
          {loading ? "Uploading..." : "Save Event"}
        </button>
      </div>
    </div>
  );
}