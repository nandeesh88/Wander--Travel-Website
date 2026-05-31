"use client";
import { useState } from "react";
import { Plus, Trash2, MapPin, Package, FileText, Cpu, Shirt, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

interface DayPlan {
  id: string;
  day: number;
  activities: string[];
}

interface PackingItem {
  id: string;
  name: string;
  category: string;
  checked: boolean;
}

const categoryIcons: Record<string, React.ReactNode> = {
  Documents: <FileText className="w-4 h-4" />,
  Tech: <Cpu className="w-4 h-4" />,
  Clothes: <Shirt className="w-4 h-4" />,
  Toiletries: <Droplets className="w-4 h-4" />,
};

const initialPacking: PackingItem[] = [
  { id: "1", name: "Passport", category: "Documents", checked: false },
  { id: "2", name: "Travel insurance", category: "Documents", checked: false },
  { id: "3", name: "Camera", category: "Tech", checked: false },
  { id: "4", name: "Phone charger", category: "Tech", checked: false },
  { id: "5", name: "Portable power bank", category: "Tech", checked: false },
  { id: "6", name: "Comfortable shoes", category: "Clothes", checked: false },
  { id: "7", name: "Light jacket", category: "Clothes", checked: false },
  { id: "8", name: "Sunscreen SPF 50", category: "Toiletries", checked: false },
  { id: "9", name: "First aid kit", category: "Toiletries", checked: false },
];

export default function ItineraryPage() {
  const [tripName, setTripName] = useState("My Adventure");
  const [days, setDays] = useState<DayPlan[]>([
    { id: "1", day: 1, activities: ["Arrive at destination", "Check into hotel"] },
  ]);
  const [newActivity, setNewActivity] = useState("");
  const [selectedDay, setSelectedDay] = useState(1);
  const [packingList, setPackingList] = useState<PackingItem[]>(initialPacking);
  const [newPackingItem, setNewPackingItem] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Documents");

  const addDay = () => {
    const newDay = { id: String(days.length + 1), day: days.length + 1, activities: [] };
    setDays([...days, newDay]);
  };

  const addActivity = () => {
    if (!newActivity.trim()) return;
    setDays(days.map((d) => d.day === selectedDay ? { ...d, activities: [...d.activities, newActivity.trim()] } : d));
    setNewActivity("");
  };

  const removeActivity = (dayNumber: number, activityIndex: number) => {
    setDays(days.map((d) => d.day === dayNumber ? { ...d, activities: d.activities.filter((_, i) => i !== activityIndex) } : d));
  };

  const togglePackingItem = (id: string) => {
    setPackingList(packingList.map((item) => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const addPackingItem = () => {
    if (!newPackingItem.trim()) return;
    setPackingList([...packingList, { id: String(Date.now()), name: newPackingItem.trim(), category: selectedCategory, checked: false }]);
    setNewPackingItem("");
  };

  const packingCategories = Array.from(new Set(packingList.map((item) => item.category)));
  const checkedCount = packingList.filter((i) => i.checked).length;

  return (
    <div className="min-h-screen pt-28 pb-16 bg-sand">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-10">
          <p className="text-terracotta text-sm tracking-[0.25em] uppercase mb-2 font-medium">Your Journey</p>
          <input
            type="text"
            value={tripName}
            onChange={(e) => setTripName(e.target.value)}
            className="font-display text-5xl md:text-6xl text-forest bg-transparent border-none outline-none w-full italic placeholder:text-forest/30"
            placeholder="Name your adventure..."
          />
          <p className="text-forest/50 mt-2 font-light">Plan your perfect journey, one day at a time</p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT — Inputs */}
          <div className="space-y-6">
            {/* Day Builder */}
            <div className="rounded-xl p-6 border-l-4 border-terracotta" style={{ backgroundColor: "rgba(122,140,110,0.1)" }}>
              <h2 className="font-display text-3xl text-forest mb-5">Build Your Days</h2>

              {/* Day Selector */}
              <div className="flex gap-2 mb-5 flex-wrap">
                {days.map((day) => (
                  <button
                    key={day.id}
                    onClick={() => setSelectedDay(day.day)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedDay === day.day ? "bg-terracotta text-sand shadow-md" : "bg-sand text-forest hover:bg-terracotta/10 border border-terracotta/20"
                    }`}
                  >
                    Day {day.day}
                  </button>
                ))}
                <button
                  onClick={addDay}
                  className="px-4 py-2 rounded-full bg-amber text-forest hover:bg-amber/80 transition-colors flex items-center gap-1 text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  Add Day
                </button>
              </div>

              {/* Add Activity */}
              <div className="flex gap-2">
                <Input
                  value={newActivity}
                  onChange={(e) => setNewActivity(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addActivity()}
                  placeholder="Add an activity or place to visit..."
                  className="flex-1"
                />
                <Button onClick={addActivity} size="sm" className="flex-shrink-0">
                  <Plus className="w-4 h-4" />
                  Add
                </Button>
              </div>
            </div>

            {/* Packing List */}
            <div className="rounded-xl p-6 border-l-4 border-amber" style={{ backgroundColor: "rgba(122,140,110,0.1)" }}>
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display text-3xl text-forest">Packing List</h2>
                <span className="text-xs bg-terracotta/10 text-terracotta px-3 py-1 rounded-full font-medium">
                  {checkedCount}/{packingList.length} packed
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-1.5 bg-forest/10 rounded-full mb-6 overflow-hidden">
                <div
                  className="h-full bg-terracotta rounded-full transition-all duration-500"
                  style={{ width: `${packingList.length ? (checkedCount / packingList.length) * 100 : 0}%` }}
                />
              </div>

              {packingCategories.map((category) => (
                <div key={category} className="mb-5">
                  <div className="flex items-center gap-2 text-terracotta text-xs font-medium uppercase tracking-wide mb-3">
                    {categoryIcons[category] || <Package className="w-4 h-4" />}
                    {category}
                  </div>
                  <div className="space-y-2 pl-2">
                    {packingList.filter((item) => item.category === category).map((item) => (
                      <label key={item.id} className="flex items-center gap-3 cursor-pointer group">
                        <Checkbox
                          checked={item.checked}
                          onCheckedChange={() => togglePackingItem(item.id)}
                        />
                        <span className={`text-sm transition-colors ${item.checked ? "line-through text-forest/30" : "text-forest group-hover:text-terracotta"}`}>
                          {item.name}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}

              {/* Add item */}
              <div className="flex gap-2 mt-4 pt-4 border-t border-terracotta/10">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-terracotta/20 bg-sand text-forest text-sm focus:outline-none focus:border-terracotta"
                >
                  {["Documents", "Tech", "Clothes", "Toiletries"].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <Input
                  value={newPackingItem}
                  onChange={(e) => setNewPackingItem(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addPackingItem()}
                  placeholder="Add item..."
                  className="flex-1"
                />
                <Button onClick={addPackingItem} size="sm">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* RIGHT — Live Preview */}
          <div className="lg:sticky lg:top-28 h-fit">
            <div className="bg-sand rounded-xl shadow-xl p-8 border-2 border-terracotta/10">
              <h2 className="font-display text-4xl text-forest mb-1 text-center italic">
                {tripName || "My Adventure"}
              </h2>
              <div className="flex items-center justify-center gap-2 text-forest/30 mb-8">
                <div className="h-px w-12 bg-terracotta/20" />
                <div className="w-1.5 h-1.5 rounded-full bg-terracotta/30" />
                <div className="h-px w-12 bg-terracotta/20" />
              </div>

              {days.length === 0 ? (
                <p className="text-center text-forest/30 py-12 font-light italic">Start by adding your first day</p>
              ) : (
                <div className="space-y-6">
                  {days.map((day, dayIndex) => (
                    <div key={day.id}>
                      <div className="flex items-center gap-4 mb-3">
                        <div className="flex-shrink-0 w-11 h-11 rounded-full bg-terracotta text-sand flex items-center justify-center font-display text-lg shadow-md">
                          {day.day}
                        </div>
                        <h3 className="font-display text-2xl text-forest">Day {day.day}</h3>
                      </div>

                      {day.activities.length > 0 ? (
                        <div className="ml-14 space-y-2">
                          {day.activities.map((activity, index) => (
                            <div key={index} className="flex items-start gap-3 group">
                              <MapPin className="w-4 h-4 text-terracotta flex-shrink-0 mt-0.5" />
                              <p className="text-forest/80 flex-1 text-sm leading-relaxed">{activity}</p>
                              <button
                                onClick={() => removeActivity(day.day, index)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity text-red-400 hover:text-red-500"
                                aria-label="Remove activity"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="ml-14 text-forest/30 italic text-sm">No activities yet — add some above</p>
                      )}

                      {dayIndex < days.length - 1 && (
                        <div className="ml-5 mt-4 mb-2 h-8 border-l-2 border-dotted border-terracotta/25" />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
