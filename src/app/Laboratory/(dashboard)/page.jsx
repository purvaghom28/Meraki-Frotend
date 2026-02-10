export default function LaboratoryHome() {
  return (
    <div className="space-y-6">

      {/* 🧠 Header Info */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl font-bold text-gray-800">
          Laboratory Module
        </h2>
        <p className="text-gray-600 mt-1">
          Manage lab test requests, reports, and notifications efficiently
        </p>
      </div>

      {/* 📊 KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard title="Pending Tests" value="24" color="bg-yellow-100" />
        <KpiCard title="Completed Today" value="18" color="bg-green-100" />
        <KpiCard title="Reports Uploaded" value="120" color="bg-blue-100" />
        <KpiCard title="Notifications Sent" value="56" color="bg-purple-100" />
      </div>

      {/* 🚀 Quick Actions */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <ActionCard title="View Test Requests" desc="Check pending lab tests" />
          <ActionCard title="Input Results" desc="Add test report results" />
          <ActionCard title="Upload Reports" desc="Upload PDFs & images" />
          <ActionCard title="Send Notifications" desc="Notify doctors & patients" />
        </div>
      </div>

      {/* 🕒 Recent Activity */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>

        <ul className="space-y-3 text-sm text-gray-700">
          <li>🧪 Blood Test result uploaded for John Doe</li>
          <li>📤 X-Ray report uploaded for Aisha Khan</li>
          <li>🔔 Doctor notified about MRI results</li>
          <li>📝 Report updated for Patient ID #2345</li>
        </ul>
      </div>

    </div>
  );
}

/* ---------------- Components ---------------- */

function KpiCard({ title, value, color }) {
  return (
    <div className={`p-6 rounded-xl shadow ${color}`}>
      <h4 className="text-gray-600 text-sm">{title}</h4>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}

function ActionCard({ title, desc }) {
  return (
    <div className="border p-4 rounded-lg hover:shadow-md transition cursor-pointer">
      <h4 className="font-semibold">{title}</h4>
      <p className="text-sm text-gray-600 mt-1">{desc}</p>
    </div>
  );
}
