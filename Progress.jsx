export default function Progress() {
  return (
    <div className="p-6 pb-20">
      <h2 className="text-2xl font-bold mb-6">📊 Your Progress</h2>

      {/* Streak card */}
      <div className="bg-slate-800 rounded-2xl p-5 mb-4 shadow-lg">
        <p className="text-lg mb-2">🔥 Days streak</p>
        <p className="text-3xl font-bold text-primary">12</p>
      </div>

      {/* Practice stats */}
      <div className="bg-slate-800 rounded-2xl p-5 mb-4 shadow-lg">
        <p className="text-lg mb-2">🎯 Practice stats</p>
        <p>Total practices: <b>12</b></p>
        <p>Last practice: <b>Today</b></p>
      </div>

      {/* Band score */}
      <div className="bg-slate-800 rounded-2xl p-5 shadow-lg">
        <p className="text-lg mb-3">🏆 Estimated Band</p>

        <div className="flex justify-between mb-1">
          <span>Fluency</span>
          <span>6.5</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2 mb-3">
          <div className="bg-primary h-2 rounded-full w-[65%]"></div>
        </div>

        <div className="flex justify-between mb-1">
          <span>Vocabulary</span>
          <span>7.0</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2 mb-3">
          <div className="bg-primary h-2 rounded-full w-[70%]"></div>
        </div>

        <div className="flex justify-between mb-1">
          <span>Grammar</span>
          <span>6.0</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2">
          <div className="bg-primary h-2 rounded-full w-[60%]"></div>
        </div>
      </div>
    </div>
  )
}
