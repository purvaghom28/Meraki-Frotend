"use client";
import { useState } from "react";

export default function AddPatient({ onAdd, onClose }) {
  const genderOptions = ["Male", "Female", "Other"];
  const doctorOptions = ["Dr. Smith", "Dr. Patel", "Dr. Mehta"];
  const sampleOptions = ["Blood", "Urine", "Saliva", "Stool"];
  const testOptions = ["CBC", "Sugar", "Thyroid", "Urine Routine"];

  const [form, setForm] = useState({
    email: "",
    name: "",
    age: "",
    gender: "",
    doctor: "",
    sample: "",
    tests: [],
    manualTest: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleTest = (test) => {
    setForm((prev) => ({
      ...prev,
      tests: prev.tests.includes(test)
        ? prev.tests.filter((t) => t !== test)
        : [...prev.tests, test],
    }));
  };

  const addManualTest = () => {
    if (form.manualTest.trim()) {
      setForm((prev) => ({
        ...prev,
        tests: [...prev.tests, form.manualTest.trim()],
        manualTest: "",
      }));
    }
  };

  const submitPatient = () => {
    const newPatient = {
      id: form.email,
      name: form.name,
      age: form.age,
      gender: form.gender,
      doctor: form.doctor,
      sample: form.sample,
      tests: form.tests,
      dateTime: new Date().toLocaleString(),
      status: "Pending",
    };
    onAdd(newPatient);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4">Add Test Request</h2>

        <div className="grid grid-cols-2 gap-3">
          <input
            name="email"
            placeholder="Patient Email (Patient ID)"
            onChange={handleChange}
            className="border p-2 rounded col-span-2"
          />

          <input
            name="name"
            placeholder="Patient Name"
            onChange={handleChange}
            className="border p-2 rounded col-span-2"
          />

          <input
            name="age"
            placeholder="Age"
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <select
            name="gender"
            onChange={handleChange}
            className="border p-2 rounded"
          >
            <option value="">Select Gender</option>
            {genderOptions.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>

          <select
            name="doctor"
            onChange={handleChange}
            className="border p-2 rounded col-span-2"
          >
            <option value="">Select Doctor</option>
            {doctorOptions.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>

          <select
            name="sample"
            onChange={handleChange}
            className="border p-2 rounded col-span-2"
          >
            <option value="">Select Sample Type</option>
            {sampleOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Tests */}
        <div className="mt-4">
          <p className="font-semibold mb-2">Select Tests</p>

          <div className="grid grid-cols-2 gap-2">
            {testOptions.map((test) => (
              <label key={test} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.tests.includes(test)}
                  onChange={() => toggleTest(test)}
                />
                {test}
              </label>
            ))}
          </div>

          <div className="flex gap-2 mt-3">
            <input
              placeholder="Other Test"
              value={form.manualTest}
              onChange={(e) =>
                setForm({ ...form, manualTest: e.target.value })
              }
              className="border p-2 rounded flex-1"
            />
            <button
              type="button"
              onClick={addManualTest}
              className="bg-blue-600 text-white px-3 rounded"
            >
              Add
            </button>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onClose} className="px-4 py-2 border rounded-lg">
            Cancel
          </button>
          <button
            onClick={submitPatient}
            className="px-4 py-2 bg-green-600 text-white rounded-lg"
          >
            Add Request
          </button>
        </div>
      </div>
    </div>
  );
}
