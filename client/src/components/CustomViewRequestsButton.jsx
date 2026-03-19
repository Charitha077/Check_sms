// import { useState } from "react";
// import FilterRequestsModal from "./FilterRequestsModal";

// export default function CustomViewRequestsButton({ role: roleProp }) {
//   const [open, setOpen] = useState(false);
//   const role = roleProp || (typeof localStorage !== "undefined" ? localStorage.getItem("role") : null) || "MENTOR";

//   return (
//     <>
//       <button
//         type="button"
//         onClick={() => setOpen(true)}
//         className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition"
//       >
//         <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
//         </svg>
//         Custom View Requests
//       </button>
//       <FilterRequestsModal open={open} onClose={() => setOpen(false)} role={role} />
//     </>
//   );
// }

import { useState } from "react";
import FilterRequestsModal from "./FilterRequestsModal";

export default function CustomViewRequestsButton({ role: roleProp }) {
  const [open, setOpen] = useState(false);
  const role = roleProp || (typeof localStorage !== "undefined" ? localStorage.getItem("role") : null) || "MENTOR";

  return (
    <>
      {/* The component now renders as the Dashboard Card itself */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group flex flex-col items-center bg-white dark:bg-gray-800 rounded-[2rem] p-10 shadow-xl border border-transparent hover:border-amber-500 transition-all duration-300 transform hover:-translate-y-2"
      >
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm bg-amber-50 dark:bg-amber-900/30 text-amber-600">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">Custom View</h3>
      </button>

      {/* The Modal triggered by the card above */}
      <FilterRequestsModal open={open} onClose={() => setOpen(false)} role={role} />
    </>
  );
}