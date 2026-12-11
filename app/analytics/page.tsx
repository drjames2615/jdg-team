export default function AnalyticsPage() {
  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-2xl font-semibold">Analytics</h1>
        <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
          Live
        </span>
      </div>
      <div className="bg-white border rounded-xl p-8 text-center text-gray-500">
        <p>Real-time analytics will appear here.</p>
      </div>
    </div>
  );
}
