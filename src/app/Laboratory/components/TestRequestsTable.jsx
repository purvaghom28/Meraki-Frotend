"use client";
import { useState } from "react";
import AddPatient from "./addpatient";

export default function TestRequestsTable() {
  const [patients, setPatients] = useState([
    {
      id: "johndoe@gmail.com",
      name: "John Doe",
      age: 34,
      gender: "Male",
      doctor: "Dr. Smith",
      sample: "Blood",
      tests: ["CBC", "Sugar"],
      dateTime: "2026-01-07 09:30 AM",
      status: "Pending",
    },
  ]);

  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showAdd, setShowAdd] = useState(false);

  const markCompleted = (id) => {
    const updated = patients.map((p) =>
      p.id === id ? { ...p, status: "Completed" } : p
    );
    updated.sort((a, b) => (a.status === "Completed" ? 1 : -1));
    setPatients(updated);
  };

  const addNewPatient = (patient) => {
    setPatients((prev) => [patient, ...prev]);
  };

  return (
    <>
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Test Requests</h1>
        <button
          onClick={() => setShowAdd(true)}
          className="bg-green-600 text-white px-5 py-2 rounded-lg"
        >
          + Add Patient
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {patients.map((p) => (
          <div
            key={p.id}
            onClick={() => setSelectedPatient(p)}
            className={`p-8 rounded-2xl shadow-lg cursor-pointer
              ${p.status === "Completed" ? "bg-green-100" : "bg-white"}`}
          >
            <h3 className="font-bold text-lg">{p.name}</h3>
            <p className="text-sm text-gray-600">{p.age} yrs • {p.gender}</p>
            <p className="text-xs text-gray-500 mt-1">{p.id}</p>
            <p className="text-xs text-gray-500">{p.dateTime}</p>

            <div className="flex justify-between items-center mt-4">
              <span
                className={`px-3 py-1 rounded-full text-sm
                ${p.status === "Completed"
                  ? "bg-green-200 text-green-800"
                  : "bg-yellow-100 text-yellow-800"}`}
              >
                {p.status}
              </span>

              {p.status === "Pending" && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    markCompleted(p.id);
                  }}
                  className="bg-blue-600 text-white px-4 py-1 rounded-lg text-sm"
                >
                  Mark Completed
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedPatient && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg">
            <button
              onClick={() => setSelectedPatient(null)}
              className="float-right text-xl"
            >
              ×
            </button>

            <h2 className="text-xl font-bold mb-4">Patient Details</h2>
            <p><b>Patient ID (Email):</b> {selectedPatient.id}</p>
            <p><b>Name:</b> {selectedPatient.name}</p>
            <p><b>Doctor:</b> {selectedPatient.doctor}</p>
            <p><b>Sample:</b> {selectedPatient.sample}</p>

            <h3 className="font-semibold mt-4">Tests</h3>
            <ul className="list-disc pl-6">
              {selectedPatient.tests.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {showAdd && (
        <AddPatient
          onAdd={addNewPatient}
          onClose={() => setShowAdd(false)}
        />
      )}
    </>
  );
}
