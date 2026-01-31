import { Link } from "react-router-dom"

export default function BottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-700 flex justify-around p-3">
      <Link to="/">🏠</Link>
      <Link to="/speaking">🎤</Link>
      <Link to="/progress">🏆</Link>
    </div>
  )
}
