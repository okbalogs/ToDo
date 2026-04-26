"use client";

import { useState } from "react";
import PhotoUpload from "@/components/PhotoUpload";
import TimestampCanvas from "@/components/TimestampCanvas";
import Controls, { TimestampSettings } from "@/components/Controls";

function localISONow(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function Home() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [settings, setSettings] = useState<TimestampSettings>({
    datetime: localISONow(),
    location1: "",
    location2: "",
    location3: "",
    location4: "",
    color: "#ffffff",
    position: "top-right",
  });

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Photo Timestamp Editor</h1>
        <p className="text-gray-500 text-sm mb-8">Add a date, time, and location stamp to your photos.</p>

        {!image && (
          <div className="mb-6">
            <PhotoUpload onImageLoad={setImage} />
          </div>
        )}

        {image && (
          <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-8">
            <aside className="space-y-6">
              <button
                onClick={() => setImage(null)}
                className="text-sm text-blue-500 hover:underline"
              >
                ← Change photo
              </button>
              <Controls settings={settings} onChange={setSettings} />
            </aside>

            <section>
              <TimestampCanvas image={image} settings={settings} />
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
