export default function ComparisonTable() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-white mb-12">
          Excel vs TRIVIQE
        </h2>

        <div className="overflow-auto">
          <table className="w-full text-white">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="py-4">Feature</th>
                <th>Excel</th>
                <th className="text-cyan-400">TRIVIQE</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b border-slate-800">
                <td className="py-4">Website</td>
                <td>❌</td>
                <td>✅</td>
              </tr>

              <tr className="border-b border-slate-800">
                <td className="py-4">Attendance</td>
                <td>❌</td>
                <td>✅</td>
              </tr>

              <tr className="border-b border-slate-800">
                <td className="py-4">Payments</td>
                <td>❌</td>
                <td>✅</td>
              </tr>

              <tr>
                <td className="py-4">Reports</td>
                <td>❌</td>
                <td>✅</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}