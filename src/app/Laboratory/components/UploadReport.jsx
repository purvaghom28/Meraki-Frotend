"use client";

import { useState } from "react";
import jsPDF from "jspdf";

export default function UploadReport() {
  const [patientEmail, setPatientEmail] = useState("");
  const [recipient, setRecipient] = useState({
    doctor: false,
    patient: false,
  });

  // 🔹 MOCKED saved results (normally fetched using patientEmail)
  const savedReport = {
    patientId: "rahul.sharma@gmail.com",
    patientName: "Rahul Sharma",
    age: 35,
    gender: "Male",
    doctorName: "Dr. Mehta",
    tests: [
      { name: "Blood Sugar", result: "110 mg/dL" },
      { name: "Hemoglobin", result: "13.5 g/dL" },
    ],
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(16);
    doc.text("Hospital Laboratory Report", 20, y);
    y += 10;

    doc.setFontSize(11);
    doc.text(`Patient ID (Email): ${savedReport.patientId}`, 20, y);
    y += 6;
    doc.text(`Name: ${savedReport.patientName}`, 20, y);
    y += 6;
    doc.text(`Age: ${savedReport.age}`, 20, y);
    y += 6;
    doc.text(`Gender: ${savedReport.gender}`, 20, y);
    y += 6;
    doc.text(`Doctor: ${savedReport.doctorName}`, 20, y);
    y += 10;

    doc.text("Test Results:", 20, y);
    y += 8;

    savedReport.tests.forEach((test) => {
      doc.text(`${test.name}: ${test.result}`, 25, y);
      y += 6;
    });

    // 📄 PDF filename includes patient email
    doc.save(`Lab_Report_${savedReport.patientId}.pdf`);
  };

  const sendReport = () => {
    console.log({
      patientId: patientEmail,
      sendToDoctor: recipient.doctor,
      sendToPatient: recipient.patient,
      report: savedReport,
    });
    alert("Report sent successfully");
  };

  return (
    <div className="bg-white p-6 shadow rounded-xl max-w-xl">
      <h2 className="text-xl font-semibold mb-4">
        Generate & Send Lab Report
      </h2>

      <input
        className="w-full p-3 border rounded-lg mb-3"
        placeholder="Enter Patient Email (Patient ID)"
        value={patientEmail}
        onChange={(e) => setPatientEmail(e.target.value)}
      />

      <div className="border rounded-lg p-4 mb-4">
        <p className="font-semibold mb-2">Send Report To:</p>

        <label className="flex gap-2 items-center mb-2">
          <input
            type="checkbox"
            checked={recipient.doctor}
            onChange={(e) =>
              setRecipient({ ...recipient, doctor: e.target.checked })
            }
          />
          Doctor
        </label>

        <label className="flex gap-2 items-center">
          <input
            type="checkbox"
            checked={recipient.patient}
            onChange={(e) =>
              setRecipient({ ...recipient, patient: e.target.checked })
            }
          />
          Patient
        </label>
      </div>

      <button
        onClick={generatePDF}
        className="w-full bg-green-600 text-white p-3 rounded-lg mb-3"
      >
        Generate PDF
      </button>

      <button
        onClick={sendReport}
        className="w-full bg-purple-600 text-white p-3 rounded-lg"
      >
        Send Report
      </button>
    </div>
  );
}
