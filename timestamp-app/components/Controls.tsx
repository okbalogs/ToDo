"use client";

export interface TimestampSettings {
  datetime: string;   // ISO local string for datetime-local input
  location1: string;  // e.g. "Daddy Alaja"
  location2: string;  // e.g. "Island"
  location3: string;  // e.g. "Lagos"
  location4: string;  // e.g. "Nigeria"
  color: string;
  position: "top-right" | "top-left" | "bottom-right" | "bottom-left";
}

interface Props {
  settings: TimestampSettings;
  onChange: (s: TimestampSettings) => void;
}

const COLOR_PRESETS = [
  { label: "White", value: "#ffffff" },
  { label: "Amber", value: "#e8a000" },
  { label: "Yellow", value: "#ffe066" },
  { label: "Red", value: "#ff4444" },
];

export default function Controls({ settings, onChange }: Props) {
  function set<K extends keyof TimestampSettings>(key: K, value: TimestampSettings[K]) {
    onChange({ ...settings, [key]: value });
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Date &amp; Time</label>
        <input
          type="datetime-local"
          value={settings.datetime}
          onChange={(e) => set("datetime", e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Location Lines</label>
        <div className="space-y-2">
          {(["location1", "location2", "location3", "location4"] as const).map((key, i) => (
            <input
              key={key}
              type="text"
              placeholder={["Name / Place", "Area", "City", "Country"][i]}
              value={settings[key]}
              onChange={(e) => set(key, e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
        <select
          value={settings.position}
          onChange={(e) => set("position", e.target.value as TimestampSettings["position"])}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="top-right">Top Right</option>
          <option value="top-left">Top Left</option>
          <option value="bottom-right">Bottom Right</option>
          <option value="bottom-left">Bottom Left</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Text Color</label>
        <div className="flex gap-2 flex-wrap">
          {COLOR_PRESETS.map((c) => (
            <button
              key={c.value}
              title={c.label}
              onClick={() => set("color", c.value)}
              className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                settings.color === c.value ? "border-blue-500 scale-110" : "border-gray-300"
              }`}
              style={{ backgroundColor: c.value }}
            />
          ))}
          <input
            type="color"
            value={settings.color}
            onChange={(e) => set("color", e.target.value)}
            className="w-8 h-8 rounded-full border-2 border-gray-300 cursor-pointer"
            title="Custom color"
          />
        </div>
      </div>
    </div>
  );
}
