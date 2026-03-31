"use client";

import { useState } from "react";

const ACCENT = "hsl(45, 70%, 55%)";

export default function WildlifeEncounterPage() {
  const [location, setLocation] = useState("");
  const [travelDestination, setTravelDestination] = useState("");
  const [season, setSeason] = useState("");
  const [activity, setActivity] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ location, travelDestination, season, activity, additionalInfo }),
      });
      const data = await res.json();
      setOutput(data.output || "No response generated.");
    } catch {
      setOutput("Error generating response. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2" style={{ color: ACCENT }}>
            Wildlife Encounter Safety Guide
          </h1>
          <p className="text-gray-400">
            Enter your location or travel destination and get AI-generated safety protocols for local dangerous wildlife.
          </p>
        </div>

        <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4" style={{ color: ACCENT }}>
            Your Location &amp; Activities
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Current Location / Region</label>
                <input
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-yellow-500 transition"
                  placeholder="Pacific Northwest, Colorado Rockies..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Travel Destination (if different)</label>
                <input
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-yellow-500 transition"
                  placeholder="Costa Rica, Australian Outback..."
                  value={travelDestination}
                  onChange={(e) => setTravelDestination(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Season / Time of Year</label>
                <select
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-yellow-500 transition"
                  value={season}
                  onChange={(e) => setSeason(e.target.value)}
                >
                  <option value="">Select season</option>
                  <option value="Spring">Spring — animals emerging from hibernation</option>
                  <option value="Summer">Summer — peak outdoor activity</option>
                  <option value="Fall">Fall — mating seasons, hunting</option>
                  <option value="Winter">Winter — hibernation, food scarcity</option>
                  <option value="Year-round">Year-round resident</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Planned Activities</label>
                <select
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-yellow-500 transition"
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                >
                  <option value="">Select activity</option>
                  <option value="Hiking">Hiking / Trail Running</option>
                  <option value="Camping">Camping (tent, RV, backcountry)</option>
                  <option value="Beach/Ocean">Beach / Ocean Activities</option>
                  <option value="Water Sports">Kayaking, rafting, fishing</option>
                  <option value="Safari">Safari / Wildlife tours</option>
                  <option value="Mountaineering">Mountaineering / Rock Climbing</option>
                  <option value="Urban/Suburban">Urban / Suburban area</option>
                  <option value="Night Activities">Nighttime activities</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Additional Context</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-yellow-500 transition resize-none"
                rows={2}
                placeholder="Traveling with children or pets, known allergies (bee stings), traveling alone, known animal encounter history..."
                value={additionalInfo}
                onChange={(e) => setAdditionalInfo(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: ACCENT }}
            >
              {loading ? "Generating Safety Guide..." : "Generate Wildlife Safety Guide"}
            </button>
          </form>
        </div>

        {output && (
          <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4" style={{ color: ACCENT }}>
              Your Wildlife Safety Guide
            </h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
