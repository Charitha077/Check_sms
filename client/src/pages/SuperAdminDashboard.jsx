// import { useNavigate } from "react-router-dom";
// import {
//   UserGroupIcon,
//   PencilSquareIcon,
//   MagnifyingGlassIcon,
//   TrashIcon,
//   KeyIcon,
//   InboxIcon,
// } from "@heroicons/react/24/outline";

// export default function SuperAdminDashboard() {
//   const navigate = useNavigate();

//   const cards = [
//     { label: "Create User", icon: UserGroupIcon, action: "create" },
//     { label: "Update User", icon: PencilSquareIcon, action: "update" },
//     { label: "Get User", icon: MagnifyingGlassIcon, action: "get" },
//     { label: "Delete User", icon: TrashIcon, action: "delete" },
//     { label: "Requests", icon: InboxIcon, action: "requests" },
//     { label: "Update Password", icon: KeyIcon, action: "password" },
//     { label: "Assign HODs", icon: UserGroupIcon, action: "assign-hod" },
//   ];

//   return (
//     <>
//       <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-6">
//         Welcome Super Admin!
//       </h2>
//       <br></br><br></br>

//       <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
//         {cards.map(({ label, icon: Icon, action }) => (
//           <button
//             key={label}
//             onClick={() => navigate(`/super-admin/${action}`)}
//             className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 flex flex-col items-center gap-3 border border-transparent hover:border-blue-900 dark:hover:border-blue-400 hover:shadow-md hover:-translate-y-1 transition-all duration-200">
//             <Icon className="w-10 h-10 text-blue-900 dark:text-blue-900-400" />
//             <span className="text-sm text-gray-700 dark:text-gray-300">
//               {label}
//             </span>
//           </button>
//         ))}
//       </div>
//     </>
//   );
// }

import { useNavigate } from "react-router-dom";
import {
  UserGroupIcon,
  PencilSquareIcon,
  MagnifyingGlassIcon,
  TrashIcon,
  KeyIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
// 1. Import the custom button component
import CustomViewRequestsButton from "../components/CustomViewRequestsButton";

export default function SuperAdminDashboard() {
  const navigate = useNavigate();

  // Standard cards that use normal navigation
  const standardCards = [
    { label: "Create User", icon: UserGroupIcon, action: "create", color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Update User", icon: PencilSquareIcon, action: "update", color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Get User", icon: MagnifyingGlassIcon, action: "get", color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Delete User", icon: TrashIcon, action: "delete", color: "text-red-600", bg: "bg-red-50" },
    { label: "Update Password", icon: KeyIcon, action: "password", color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Assign HODs", icon: ShieldCheckIcon, action: "assign-hod", color: "text-cyan-600", bg: "bg-cyan-50" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-fade-in">
      <div className="mb-12">
        <h2 className="text-3xl font-black text-gray-900 dark:text-white uppercase tracking-tight">
          Super Admin <span className="text-indigo-600">Console</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 md:grid-cols-3 gap-6">
        
        {/* Render Standard Navigation Cards */}
        {standardCards.map(({ label, icon: Icon, action, color, bg }) => (
          <button
            key={label}
            onClick={() => navigate(`/super-admin/${action}`)}
            className="group relative bg-white dark:bg-gray-800 rounded-[2rem] p-8 flex flex-col items-center text-center gap-4 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
          >
            <div className={`p-4 rounded-2xl ${bg} dark:bg-opacity-10 ${color}`}>
              <Icon className="w-8 h-8" />
            </div>
            <span className="text-sm font-black uppercase tracking-widest text-gray-800 dark:text-gray-200">
              {label}
            </span>
          </button>
        ))}

        {/* 2. ADD THE CUSTOM BUTTON HERE */}
        {/* This will render as the 7th card in your grid and open the modal when clicked */}
        <CustomViewRequestsButton role="SUPER_ADMIN" />

      </div>
    </div>
  );
}