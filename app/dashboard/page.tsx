export default function DashboardPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-2">Executive Dashboard</h1>
      <p className="text-gray-500 mb-8">James Dental Group · 26 Offices</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border rounded-xl p-5">
          <div className="text-sm text-gray-500">Offices</div>
          <div className="text-3xl font-semibold mt-1">26</div>
        </div>
        <div className="bg-white border rounded-xl p-5">
          <div className="text-sm text-gray-500">Open Tasks</div>
          <div className="text-3xl font-semibold mt-1">—</div>
        </div>
        <div className="bg-white border rounded-xl p-5">
          <div className="text-sm text-gray-500">Active Projects</div>
          <div className="text-3xl font-semibold mt-1">—</div>
        </div>
        <div className="bg-white border rounded-xl p-5 border-red-100">
          <div className="text-sm text-gray-500">Overdue</div>
          <div className="text-3xl font-semibold mt-1 text-red-600">—</div>
        </div>
      </div>

      <div className="mt-8 bg-white border rounded-xl p-6">
        <h2 className="font-medium mb-2">Welcome</h2>
        <p className="text-gray-500 text-sm">
          Your Team Hub is live. Connect your Supabase data to see real metrics, tasks, and schedules.
        </p>
      </div>
    </div>
  );
}
