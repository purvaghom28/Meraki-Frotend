"use client";

import { useState } from "react";

export default function Notifications() {
  const [recipientType, setRecipientType] = useState("patient"); // patient | doctor
  const [patientId, setPatientId] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [isReminder, setIsReminder] = useState(false);
  const [message, setMessage] = useState("");

  const sendNotification = () => {
    const payload = {
      recipientType,
      patientId: recipientType === "patient" ? patientId : null,
      doctorId: recipientType === "doctor" ? doctorId : null,
      message: isReminder
        ? `Lab report is ready for Patient ID: ${patientId}`
        : message,
      type: isReminder ? "REPORT_READY_REMINDER" : "CUSTOM_MESSAGE",
      timestamp: new Date().toISOString(),
    };

    console.log("Notification Payload:", payload);
    alert("Notification sent successfully");

    setMessage("");
    setPatientId("");
    setDoctorId("");
    setIsReminder(false);
  };

  return (
    <div className="bg-white p-6 shadow rounded-xl max-w-xl">
      <h2 className="text-xl font-semibold mb-4">Send Notifications</h2>

      {/* Recipient Type */}
      <div className="mb-4">
        <p className="font-medium mb-2">Send To:</p>
        <div className="flex gap-4">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="patient"
              checked={recipientType === "patient"}
              onChange={() => setRecipientType("patient")}
            />
            Patient
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="doctor"
              checked={recipientType === "doctor"}
              onChange={() => setRecipientType("doctor")}
            />
            Doctor
          </label>
        </div>
      </div>

      {/* Patient ID */}
      {recipientType === "patient" && (
        <input
          className="w-full p-3 border rounded-lg mb-3"
          placeholder="Patient ID"
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
        />
      )}

      {/* Doctor ID */}
      {recipientType === "doctor" && (
        <input
          className="w-full p-3 border rounded-lg mb-3"
          placeholder="Doctor ID"
          value={doctorId}
          onChange={(e) => setDoctorId(e.target.value)}
        />
      )}

      {/* Message */}
      {!isReminder && (
        <textarea
          className="w-full p-3 border rounded-lg mb-3"
          placeholder="Custom message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      )}

      {/* Reminder Option */}
      <label className="flex items-center gap-2 mb-4">
        <input
          type="checkbox"
          checked={isReminder}
          onChange={(e) => setIsReminder(e.target.checked)}
        />
        Send reminder: Report is ready
      </label>

      {/* Send Button */}
      <button
        onClick={sendNotification}
        disabled={
          (recipientType === "patient" && !patientId) ||
          (recipientType === "doctor" && !doctorId)
        }
        className="w-full bg-yellow-600 text-white p-3 rounded-lg disabled:opacity-50"
      >
        Send Notification
      </button>
    </div>
  );
}
