import { Outlet } from 'react-router-dom'

function App() {
  return (
    <div className="mx-auto h-full w-full max-w-md bg-white shadow-sm dark:bg-slate-800 dark:text-slate-100">
      <Outlet />
    </div>
  )
}

export default App
