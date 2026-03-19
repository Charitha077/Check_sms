// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../services/api";

// export default function StudentHistory() {
//   const navigate = useNavigate();
//   const userId = localStorage.getItem("userId");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [grouped, setGrouped] = useState({});

//   useEffect(() => {
//     const fetchHistory = async () => {
//       setError("");
//       try {
//         const res = await api.get(`/request/student/${userId}`);
//         const list = res?.data?.data || [];

//         // Normalize records (stringify ids, timestamps)
//         const normalized = list.map((r) => ({
//           request_id: r._id?.$oid || r._id || String(r._id || ""),
//           reason: r.reason,
//           status: r.status,
//           mentor_status: r.mentor_status,
//           mentor_name: r.mentor_name,
//           mentor_remark: r.mentor_remark,
//           mentor_parent_contacted: r.mentor_parent_contacted,
//           hod_name: r.hod_name,
//           semester: r.semester,
//           academic_year: r.academic_year,
//           request_time: r.request_time,
//           approval_time: r.approval_time,
//           exit_mark_time: r.exit_mark_time,
//         }));

//         // Group by semester
//         const bySem = normalized.reduce((acc, r) => {
//           const key = r.semester ? `Semester ${r.semester}` : "Unknown Semester";
//           acc[key] = acc[key] || [];
//           acc[key].push(r);
//           return acc;
//         }, {});

//         // Sort each group's entries by request_time desc
//         Object.keys(bySem).forEach((key) => {
//           bySem[key].sort((a, b) => new Date(b.request_time) - new Date(a.request_time));
//         });

//         setGrouped(bySem);
//       } catch (err) {
//         const msg = err.response?.data?.detail || err.response?.data?.message || "Failed to load history";
//         setError(msg);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchHistory();
//   }, [userId]);

//   const formatTime = (t) => {
//     if (!t) return "-";
//     try {
//       return new Date(t).toLocaleString();
//     } catch {
//       return String(t);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
//         <div className="flex flex-col items-center gap-4">
//           <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
//           <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Loading history…</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
//       <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
//           <h1 className="text-xl font-bold text-gray-800 dark:text-white">Gate Pass History</h1>
//           <button
//             onClick={() => navigate(-1)}
//             className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-sm font-medium transition-colors"
//           >
//             <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
//             </svg>
//             Back
//           </button>
//         </div>
//       </header>

//       <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
//         {error && (
//           <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm font-medium">
//             {error}
//           </div>
//         )}

//         {Object.keys(grouped).length === 0 ? (
//           <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-12 text-center">
//             <p className="text-gray-500 dark:text-gray-400">No history found.</p>
//           </div>
//         ) : (
//           Object.entries(grouped)
//             .sort((a, b) => {
//               const getSem = (label) => (label.startsWith("Semester ") ? parseInt(label.replace("Semester ", ""), 10) : -1);
//               return getSem(b[0]) - getSem(a[0]);
//             })
//             .map(([semLabel, items]) => (
//               <section
//                 key={semLabel}
//                 className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden shadow-sm"
//               >
//                 <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50/80 dark:bg-gray-800/80 flex flex-wrap items-center justify-between gap-2">
//                   <div className="flex items-center gap-3">
//                     <span className="w-1 h-8 rounded-full bg-indigo-500" />
//                     <div>
//                       <h2 className="text-base font-semibold text-gray-800 dark:text-white">{semLabel}</h2>
//                       <p className="text-xs text-gray-500 dark:text-gray-400">
//                         Academic year: {items[0]?.academic_year || "—"}
//                       </p>
//                     </div>
//                   </div>
//                   <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-200/80 dark:bg-gray-700 px-2.5 py-1 rounded-md">
//                     {items.length} request{items.length !== 1 ? "s" : ""}
//                   </span>
//                 </div>

//                 <div className="overflow-x-auto">
//                   <table className="w-full text-left">
//                     <thead>
//                       <tr className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-700">
//                         <th className="px-6 py-3">Reason</th>
//                         <th className="px-6 py-3">Requested</th>
//                         <th className="px-6 py-3">Mentor</th>
//                         <th className="px-6 py-3">HOD</th>
//                         <th className="px-6 py-3">Status</th>
//                       </tr>
//                     </thead>
//                     <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
//                       {items.map((r) => (
//                         <tr key={r.request_id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
//                           <td className="px-6 py-4 text-sm font-medium text-gray-800 dark:text-gray-200">{r.reason}</td>
//                           <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">{formatTime(r.request_time)}</td>
//                           <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
//                             <div className="space-y-0.5">
//                               <div className="font-medium text-gray-800 dark:text-gray-200">{r.mentor_name || "—"}</div>
//                               {r.mentor_status && <div className="text-xs text-gray-500">{r.mentor_status}</div>}
//                               {r.mentor_remark && <div className="text-xs text-gray-500 italic">{r.mentor_remark}</div>}
//                             </div>
//                           </td>
//                           <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{r.hod_name || "—"}</td>
//                           <td className="px-6 py-4">
//                             <span
//                               className={`inline-flex px-2.5 py-1 rounded-lg text-[10px] font-semibold uppercase tracking-wide ${
//                                 r.status === "PENDING_MENTOR"
//                                   ? "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300"
//                                   : r.status === "PENDING_HOD"
//                                   ? "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300"
//                                   : r.status === "APPROVED" || r.status === "LEFT_CAMPUS"
//                                   ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
//                                   : r.status === "EXIT_ALLOWED"
//                                   ? "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300"
//                                   : r.status === "UNCHECKED"
//                                   ? "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
//                                   : r.status === "APPROVED_NOT_LEFT"
//                                   ? "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300"
//                                   : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300"
//                               }`}
//                             >
//                               {r.status}
//                             </span>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </section>
//             ))
//         )}
//       </main>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { 
  ChevronLeftIcon,
  ChevronRightIcon
} from "@heroicons/react/24/outline";

export default function StudentHistory() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  
  // States for Data & UI
  const [user, setUser] = useState(null); // For Navbar
  const [openProfile, setOpenProfile] = useState(false); // For Navbar
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [allRequests, setAllRequests] = useState([]);
  const [filter, setFilter] = useState("All Requests");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const fetchInitialData = async () => {
      setError("");
      try {
        // 1. Fetch Student Profile for Navbar consistency
        const profileRes = await api.get(`/student/${userId}`);
        setUser(profileRes.data.data);

        // 2. Fetch History
        const res = await api.get(`/request/student/${userId}`);
        const list = res?.data?.data || [];
        
        const normalized = list.map((r) => ({
          request_id: r._id?.$oid || r._id || String(r._id || ""),
          reason: r.reason,
          status: r.status,
          request_time: r.request_time,
          mentor_name: r.mentor_name || "—",
          mentor_remark: r.mentor_remark || "No remark",
          hod_name: r.hod_name || "—",
          // hod_remark: r.hod_remark || "No remark",
        }));

        setAllRequests(normalized.sort((a, b) => new Date(b.request_time) - new Date(a.request_time)));
      } catch (err) {
        setError("Failed to load history");
      } finally {
        setLoading(false);
      }
    };
    fetchInitialData();
  }, [userId]);

  // Filtering Logic
  const filteredData = allRequests.filter(r => {
    if (filter === "All Requests") return true;
    if (filter === "Pending") return r.status.includes("PENDING");
    if (filter === "Approved") return r.status === "APPROVED" || r.status === "EXIT_ALLOWED";
    if (filter === "Rejected") return r.status === "REJECTED";
    return true;
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  const StatusBadge = ({ status }) => {
    const styles = {
      APPROVED: "bg-green-100 text-green-700",
      PENDING: "bg-amber-100 text-amber-700",
      REJECTED: "bg-red-100 text-red-700",
    };
    const key = status?.toUpperCase().includes("APPROV") || status?.toUpperCase().includes("EXIT") ? "APPROVED" : 
                status?.toUpperCase().includes("REJECT") ? "REJECTED" : "PENDING";
    
    return (
      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${styles[key]}`}>
        {status}
      </span>
    );
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center dark:bg-gray-900"><div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-gray-900 pb-20 transition-colors">
      
      {/* IDENTICAL NAVBAR FROM DASHBOARD */}
      <header className="bg-indigo-900 text-white px-8 py-4 flex justify-between items-center shadow-lg sticky top-0 z-50">
        <h1 
          className="text-2xl font-black tracking-tighter uppercase cursor-pointer"
          onClick={() => navigate("/student/dashboard")}
        >
          FaceSure
        </h1>
        
        <div className="relative">
          <button
            onClick={() => setOpenProfile(!openProfile)}
            className="flex items-center gap-4 bg-white/10 p-1 pr-4 rounded-full hover:bg-white/20 transition"
          >
            {(() => {
              const hasFace =
                user?.student_face &&
                user.student_face !== "null" &&
                user.student_face.trim() !== "" &&
                user.student_face.length > 50;

              return (
                <img
                  src={
                    hasFace
                      ? `data:image/jpeg;base64,${user.student_face}`
                      : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          user?.name || "Student"
                        )}&background=random`
                  }
                  alt="profile"
                  className="w-10 h-10 rounded-full border-2 border-indigo-400 object-cover"
                />
              );
            })()}

            <span className="text-sm font-bold uppercase">
              {user?.name || "Student"}
            </span>
          </button>

          {openProfile && (
            <div className="absolute right-0 mt-3 w-56 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl z-50 border dark:border-gray-700 overflow-hidden text-gray-800">
              <div className="p-4 border-b dark:border-gray-700">
                <p className="text-xs text-gray-500 uppercase font-bold">Logged in as</p>
                <p className="text-sm font-black text-indigo-600 truncate">{userId}</p>
              </div>
              <button 
                onClick={() => navigate("/student/dashboard")}
                className="block w-full text-left px-5 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white text-sm font-semibold"
              >
                Dashboard
              </button>
              <button 
                onClick={() => navigate("/student/profile")}
                className="block w-full text-left px-5 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white text-sm font-semibold"
              >
                My Profile
              </button>
              <button 
                onClick={() => { localStorage.clear(); navigate("/login"); }} 
                className="block w-full text-left px-5 py-3 hover:bg-red-50 text-red-600 text-sm font-bold"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto mt-12 px-4">
        <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">Gate Pass History</h1>
        </div>

        {/* SORT/FILTER PILLS */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {["All Requests", "Pending", "Approved", "Rejected"].map((tab) => (
            <button
              key={tab}
              onClick={() => { setFilter(tab); setCurrentPage(1); }}
              className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                filter === tab 
                ? "bg-indigo-700 text-white shadow-lg shadow-indigo-200" 
                : "bg-white text-gray-500 border border-gray-100 hover:bg-gray-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* DATA TABLE */}
        <div className="bg-white dark:bg-gray-800 rounded-[2rem] shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#2D336B] text-white text-[10px] uppercase tracking-[0.2em] font-black">
                  <th className="px-6 py-5">Date & Time</th>
                  <th className="px-6 py-5">Reason</th>
                  <th className="px-6 py-5">Mentor (Name & Reason)</th>
                  <th className="px-6 py-5">HOD (Name)</th>
                  <th className="px-6 py-5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
                {currentItems.map((r) => (
                  <tr key={r.request_id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition">
                    <td className="px-6 py-6 whitespace-nowrap">
                      <div className="text-xs font-black text-gray-800 dark:text-gray-200">
                        {new Date(r.request_time).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div className="text-[10px] font-bold text-gray-400 mt-0.5">
                        {new Date(r.request_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <p className="text-sm font-bold text-gray-700 dark:text-gray-300 max-w-[200px] truncate">{r.reason}</p>
                    </td>
                    <td className="px-6 py-6">
                      <div className="text-xs font-black text-indigo-600">{r.mentor_name}</div>
                      <div className="text-[10px] text-gray-500 italic mt-0.5 leading-tight">{r.mentor_remark}</div>
                    </td>
                    <td className="px-6 py-6">
                      <div className="text-xs font-black text-indigo-600">{r.hod_name}</div>
                      {/* <div className="text-[10px] text-gray-500 italic mt-0.5 leading-tight">{r.hod_remark}</div> */}
                    </td>
                    <td className="px-6 py-6">
                      <StatusBadge status={r.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredData.length === 0 && (
              <div className="py-20 text-center text-gray-400 font-bold uppercase tracking-widest text-sm">No History Found</div>
            )}
          </div>
        </div>

        {/* PAGINATION CONTROLS */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-10">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
              className="p-2 rounded-full border border-gray-200 bg-white disabled:opacity-30 hover:bg-gray-50 transition"
            >
              <ChevronLeftIcon className="w-5 h-5" />
            </button>
            
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-10 h-10 rounded-full font-bold text-sm transition-all ${
                  currentPage === i + 1 
                  ? "bg-indigo-700 text-white shadow-md shadow-indigo-200" 
                  : "bg-white text-gray-400 border border-gray-100 hover:bg-gray-50"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
              className="p-2 rounded-full border border-gray-200 bg-white disabled:opacity-30 hover:bg-gray-50 transition"
            >
              <ChevronRightIcon className="w-5 h-5" />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}