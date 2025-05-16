// export default function Navbar() {
//     return (
//         <nav className="bg-blue-600 text-white p-4">
//             <h1 className="text-xl fint-bold">Intern Dashboard</h1>
//         </nav>
//     )
// }


export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-4 py-3 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo / Title */}
        <h1 className="text-lg sm:text-xl font-bold">Intern Dashboard</h1>

        {/* Placeholder for future responsive items (e.g., avatar, menu, etc.) */}
        <div className="hidden sm:block">
          {/* Add nav items or profile here */}
        </div>

        {/* Mobile menu icon (optional, shown on small screens) */}
        <button className="sm:hidden focus:outline-none">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
}
