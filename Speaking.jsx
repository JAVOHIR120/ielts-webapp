export default function Speaking() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Speaking Practice</h2>

      <div className="bg-slate-800 p-5 rounded-xl">
        <p className="mb-3">Part 1 Question:</p>
        <p className="italic">
          What do you usually do in your free time?
        </p>

        <button className="mt-5 w-full bg-primary text-black py-3 rounded-xl font-semibold">
          🎙 Start Recording
        </button>
      </div>
    </div>
  )
}
