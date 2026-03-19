// import { useState, useEffect, useRef } from "react";
// import api from "../services/api";
// import * as XLSX from "xlsx";
// import { jsPDF } from "jspdf";
// import { autoTable } from "jspdf-autotable";

// const STATUS_OPTIONS = [
//   { value: "approved", label: "Approved" },
//   { value: "rejected", label: "Rejected" },
//   { value: "pending", label: "Pending" },
//   { value: "left", label: "Left" },
// ];

// const ALL_STATUS_OPTIONS = [
//   { value: "REQUESTED", label: "REQUESTED" },
//   { value: "PENDING_MENTOR", label: "PENDING_MENTOR" },
//   { value: "APPROVED_BY_MENTOR", label: "APPROVED_BY_MENTOR" },
//   { value: "REJECTED_BY_MENTOR", label: "REJECTED_BY_MENTOR" },
//   { value: "PENDING_HOD", label: "PENDING_HOD" },
//   { value: "MENTOR_UNCHECKED", label: "MENTOR_UNCHECKED" },
//   { value: "HOD_UNCHECKED", label: "HOD_UNCHECKED" },
//   { value: "UNCHECKED", label: "UNCHECKED" },
//   { value: "APPROVED", label: "APPROVED" },
//   { value: "REJECTED", label: "REJECTED" },
//   { value: "LEFT_CAMPUS", label: "LEFT_CAMPUS" },
//   { value: "APPROVED_NOT_LEFT", label: "APPROVED_NOT_LEFT" },
// ];

// const ALLOWED_FIELDS = {
//   SUPER_ADMIN: ["studentId", "name", "year", "course", "section", "college", "startDate", "endDate", "status", "hodIds", "mentorIds"],
//   ADMIN: ["studentId", "name", "year", "course", "section", "startDate", "endDate", "status", "hodIds", "mentorIds"],
//   HOD: ["studentId", "name", "year", "course", "section", "startDate", "endDate", "status", "mentorIds"],
//   MENTOR: ["studentId", "name", "startDate", "endDate", "status"],
// };

// export default function FilterRequestsModal({ open, onClose, role }) {
//   const [filterOptions, setFilterOptions] = useState({ hods: [], mentors: [] });
//   const [filters, setFilters] = useState({
//     studentId: "",
//     name: "",
//     year: "",
//     years: [],
//     course: "",
//     courses: [],
//     section: "",
//     sections: [],
//     college: "",
//     startDate: "",
//     endDate: "",
//     status: "",
//     statuses: [],
//     hodIds: [],
//     mentorIds: [],
//   });
//   const [result, setResult] = useState(null);

//   useEffect(() => {
//     if (open && (role === "ADMIN" || role === "HOD" || role === "SUPER_ADMIN")) {
//       api
//         .get("/request/filter-options")
//         .then((res) => {
//           const data = res.data?.data ?? res.data;
//           setFilterOptions({ hods: data?.hods ?? [], mentors: data?.mentors ?? [] });
//         })
//         .catch(() => setFilterOptions({ hods: [], mentors: [] }));
//     }
//   }, [open, role]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [page, setPage] = useState(1);
//   const [downloadOpen, setDownloadOpen] = useState(false);
//   const [downloading, setDownloading] = useState(false);
//   const downloadRef = useRef(null);
//   const pageSize = 20;

//   const allowed = ALLOWED_FIELDS[role] || ALLOWED_FIELDS.MENTOR;
//   const hasHodCheckboxes = allowed.includes("hodIds");
//   const hasMentorCheckboxes = allowed.includes("mentorIds");
//   const hasDateFilter = allowed.includes("startDate") && allowed.includes("endDate");

//   const toDateString = (d) => d.toISOString().slice(0, 10);

//   const setDateRangePreset = (preset) => {
//     const today = new Date();
//     const todayStr = toDateString(today);
//     let startStr = todayStr;
//     let endStr = todayStr;
//     if (preset === "today") {
//       startStr = todayStr;
//       endStr = todayStr;
//     } else if (preset === "lastWeek") {
//       const start = new Date(today);
//       start.setDate(start.getDate() - 7);
//       startStr = toDateString(start);
//       endStr = todayStr;
//     } else if (preset === "last15Days") {
//       const start = new Date(today);
//       start.setDate(start.getDate() - 15);
//       startStr = toDateString(start);
//       endStr = todayStr;
//     } else if (preset === "past30Days") {
//       const start = new Date(today);
//       start.setDate(start.getDate() - 30);
//       startStr = toDateString(start);
//       endStr = todayStr;
//     }
//     setFilters((f) => ({ ...f, startDate: startStr, endDate: endStr }));
//   };

//   const buildPayload = () => {
//     const payload = { page, pageSize: pageSize, sortBy: "request_time", sortOrder: "desc" };
//     if (filters.studentId?.trim()) payload.studentId = filters.studentId.trim();
//     if (filters.name?.trim()) payload.name = filters.name.trim();
//     if (filters.year !== "" && filters.year != null) payload.year = Number(filters.year);
//     if (filters.course?.trim()) payload.course = filters.course.trim();
//     if (filters.section?.trim()) payload.section = filters.section.trim();
//     if (role === "SUPER_ADMIN" && filters.college?.trim()) payload.college = filters.college.trim();
//     if (filters.startDate?.trim()) payload.startDate = filters.startDate.trim();
//     if (filters.endDate?.trim()) payload.endDate = filters.endDate.trim();
//     if (filters.status?.trim()) payload.statuses = [filters.status.trim()];
//     if (filters.statuses?.length) payload.statuses = filters.statuses;
//     if (hasHodCheckboxes && filters.hodIds?.length) payload.hodIds = filters.hodIds;
//     if (hasMentorCheckboxes && filters.mentorIds?.length) payload.mentorIds = filters.mentorIds;
//     return payload;
//   };

//   const handleApply = async () => {
//     setError("");
//     setLoading(true);
//     setResult(null);
//     try {
//       const res = await api.post("/request/filter", buildPayload());
//       const data = res.data?.data ?? res.data;
//       setResult(Array.isArray(data) ? { items: data, total: data.length, page: 1, pageSize } : data);
//     } catch (err) {
//       setError(err.response?.data?.detail || err.response?.data?.message || "Failed to fetch filtered requests.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleClear = () => {
//     setFilters({
//       studentId: "",
//       name: "",
//       year: "",
//       years: [],
//       course: "",
//       courses: [],
//       section: "",
//       sections: [],
//       college: "",
//       startDate: "",
//       endDate: "",
//       status: "",
//       statuses: [],
//       hodIds: [],
//       mentorIds: [],
//     });
//     setResult(null);
//     setError("");
//     setPage(1);
//   };

//   const fetchAllForDownload = async () => {
//     const payload = { ...buildPayload(), page: 1, pageSize: Math.min(10000, total || 1000) };
//     const res = await api.post("/request/filter", payload);
//     const data = res.data?.data ?? res.data;
//     return Array.isArray(data) ? data : (data?.items ?? []);
//   };

//   const handleDownload = async (format) => {
//     setDownloadOpen(false);
//     if (items.length === 0 && total === 0) return;
//     setDownloading(true);
//     try {
//       const allItems = total <= pageSize ? items : await fetchAllForDownload();
//       const headers = ["Student ID", "Name", "College", "Course", "Year", "Section", "Reason", "Status", "Request time"];
//       const rows = allItems.map((r) => [
//         r.student_id ?? "",
//         r.student_name ?? "",
//         r.college ?? "",
//         r.course ?? "",
//         r.year ?? "",
//         r.section ?? "",
//         r.reason ?? "",
//         r.status ?? "",
//         r.request_time ? new Date(r.request_time).toLocaleString() : "—",
//       ]);

//       const filename = `filtered-requests-${new Date().toISOString().slice(0, 10)}`;

//       if (format === "xlsx") {
//         const ws = XLSX.utils.aoa_to_sheet([headers, ...rows]);
//         const wb = XLSX.utils.book_new();
//         XLSX.utils.book_append_sheet(wb, ws, "Requests");
//         XLSX.writeFile(wb, `${filename}.xlsx`);
//       } else {
//         const doc = new jsPDF({ orientation: "landscape" });
//         autoTable(doc, {
//           head: [headers],
//           body: rows,
//           styles: { fontSize: 8 },
//         });
//         doc.save(`${filename}.pdf`);
//       }
//     } catch (err) {
//       setError(err.response?.data?.detail || "Download failed.");
//     } finally {
//       setDownloading(false);
//     }
//   };

//   useEffect(() => {
//     const close = (e) => {
//       if (downloadRef.current && !downloadRef.current.contains(e.target)) setDownloadOpen(false);
//     };
//     document.addEventListener("click", close);
//     return () => document.removeEventListener("click", close);
//   }, []);

//   const handlePage = (dir) => {
//     const next = page + dir;
//     if (next < 1) return;
//     setPage(next);
//     setResult(null);
//     setLoading(true);
//     setError("");
//     api
//       .post("/request/filter", { ...buildPayload(), page: next })
//       .then((res) => {
//         const data = res.data?.data ?? res.data;
//         setResult(Array.isArray(data) ? { items: data, total: data.length, page: next, pageSize } : data);
//       })
//       .catch((err) => setError(err.response?.data?.detail || "Failed to fetch."))
//       .finally(() => setLoading(false));
//   };

//   if (!open) return null;

//   const items = result?.items ?? [];
//   const total = result?.total ?? 0;
//   const totalPages = Math.max(1, Math.ceil(total / pageSize));

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
//       <div
//         className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
//           <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Custom View Requests</h3>
//           <button
//             type="button"
//             onClick={onClose}
//             className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-2xl leading-none"
//             aria-label="Close"
//           >
//             &times;
//           </button>
//         </div>

//         <div className="p-6 overflow-y-auto flex-1">
//           {/* Filters */}
//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
//             {allowed.includes("studentId") && (
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Student ID</label>
//                 <input
//                   type="text"
//                   value={filters.studentId}
//                   onChange={(e) => setFilters((f) => ({ ...f, studentId: e.target.value }))}
//                   className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
//                   placeholder="Optional"
//                 />
//               </div>
//             )}
//             {allowed.includes("name") && (
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
//                 <input
//                   type="text"
//                   value={filters.name}
//                   onChange={(e) => setFilters((f) => ({ ...f, name: e.target.value }))}
//                   className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
//                   placeholder="Optional"
//                 />
//               </div>
//             )}
//             {allowed.includes("year") && (
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Year</label>
//                 <input
//                   type="number"
//                   min="1"
//                   value={filters.year}
//                   onChange={(e) => setFilters((f) => ({ ...f, year: e.target.value }))}
//                   className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
//                   placeholder="Optional"
//                 />
//               </div>
//             )}
//             {allowed.includes("course") && (
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Course</label>
//                 <input
//                   type="text"
//                   value={filters.course}
//                   onChange={(e) => setFilters((f) => ({ ...f, course: e.target.value }))}
//                   className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
//                   placeholder="Optional"
//                 />
//               </div>
//             )}
//             {allowed.includes("section") && (
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Section</label>
//                 <input
//                   type="text"
//                   value={filters.section}
//                   onChange={(e) => setFilters((f) => ({ ...f, section: e.target.value }))}
//                   className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
//                   placeholder="Optional"
//                 />
//               </div>
//             )}
//             {allowed.includes("college") && (
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">College</label>
//                 <input
//                   type="text"
//                   value={filters.college}
//                   onChange={(e) => setFilters((f) => ({ ...f, college: e.target.value }))}
//                   className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
//                   placeholder="Optional"
//                 />
//               </div>
//             )}
//             {hasDateFilter && (
//               <div className="col-span-2 md:col-span-3 lg:col-span-4">
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Date range presets</label>
//                 <div className="flex flex-wrap gap-2">
//                   <button
//                     type="button"
//                     onClick={() => setDateRangePreset("today")}
//                     className="px-3 py-1.5 rounded-lg text-sm font-medium border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
//                   >
//                     Today
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => setDateRangePreset("lastWeek")}
//                     className="px-3 py-1.5 rounded-lg text-sm font-medium border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
//                   >
//                     Last week
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => setDateRangePreset("last15Days")}
//                     className="px-3 py-1.5 rounded-lg text-sm font-medium border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
//                   >
//                     Last 15 days
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => setDateRangePreset("past30Days")}
//                     className="px-3 py-1.5 rounded-lg text-sm font-medium border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
//                   >
//                     Past 30 days
//                   </button>
//                 </div>
//               </div>
//             )}
//             {allowed.includes("startDate") && (
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Start date</label>
//                 <input
//                   type="date"
//                   value={filters.startDate}
//                   onChange={(e) => setFilters((f) => ({ ...f, startDate: e.target.value }))}
//                   className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
//                 />
//               </div>
//             )}
//             {allowed.includes("endDate") && (
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">End date</label>
//                 <input
//                   type="date"
//                   value={filters.endDate}
//                   onChange={(e) => setFilters((f) => ({ ...f, endDate: e.target.value }))}
//                   className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
//                 />
//               </div>
//             )}
//             {allowed.includes("status") && (
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
//                 <select
//                   value={filters.status}
//                   onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}
//                   className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
//                 >
//                   <option value="">All</option>
//                   <optgroup label="Quick">
//                     {STATUS_OPTIONS.map((o) => (
//                       <option key={o.value} value={o.value}>
//                         {o.label}
//                       </option>
//                     ))}
//                   </optgroup>
//                   <optgroup label="All statuses">
//                     {ALL_STATUS_OPTIONS.map((o) => (
//                       <option key={o.value} value={o.value}>
//                         {o.label}
//                       </option>
//                     ))}
//                   </optgroup>
//                 </select>
//               </div>
//             )}
//             {hasHodCheckboxes && filterOptions.hods?.length > 0 && (
//               <div className="col-span-2 md:col-span-3 lg:col-span-4">
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">HODs</label>
//                 <div className="flex flex-wrap gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50/50 dark:bg-gray-700/30 max-h-32 overflow-y-auto">
//                   {filterOptions.hods.map((h) => (
//                     <label key={h.id} className="flex items-center gap-2 cursor-pointer">
//                       <input
//                         type="checkbox"
//                         checked={filters.hodIds?.includes(h.id) ?? false}
//                         onChange={(e) => {
//                           const checked = e.target.checked;
//                           setFilters((f) => ({
//                             ...f,
//                             hodIds: checked ? [...(f.hodIds || []), h.id] : (f.hodIds || []).filter((id) => id !== h.id),
//                           }));
//                         }}
//                         className="rounded border-gray-400"
//                       />
//                       <span className="text-sm text-gray-800 dark:text-gray-200">
//                         {h.name} ({h.id})
//                       </span>
//                     </label>
//                   ))}
//                 </div>
//               </div>
//             )}
//             {hasMentorCheckboxes && filterOptions.mentors?.length > 0 && (
//               <div className="col-span-2 md:col-span-3 lg:col-span-4">
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Mentors</label>
//                 <div className="flex flex-wrap gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50/50 dark:bg-gray-700/30 max-h-32 overflow-y-auto">
//                   {filterOptions.mentors.map((m) => (
//                     <label key={m.id} className="flex items-center gap-2 cursor-pointer">
//                       <input
//                         type="checkbox"
//                         checked={filters.mentorIds?.includes(m.id) ?? false}
//                         onChange={(e) => {
//                           const checked = e.target.checked;
//                           setFilters((f) => ({
//                             ...f,
//                             mentorIds: checked ? [...(f.mentorIds || []), m.id] : (f.mentorIds || []).filter((id) => id !== m.id),
//                           }));
//                         }}
//                         className="rounded border-gray-400"
//                       />
//                       <span className="text-sm text-gray-800 dark:text-gray-200">
//                         {m.name} ({m.id})
//                       </span>
//                     </label>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           {error && (
//             <div className="mb-4 px-4 py-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-sm">
//               {error}
//             </div>
//           )}

//           <div className="flex gap-3 mb-6">
//             <button
//               type="button"
//               onClick={handleApply}
//               disabled={loading}
//               className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50"
//             >
//               {loading ? "Loading…" : "Apply"}
//             </button>
//             <button
//               type="button"
//               onClick={handleClear}
//               className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-700"
//             >
//               Clear
//             </button>
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-700"
//             >
//               Close
//             </button>
//           </div>

//           {/* Results */}
//           {result !== null && (
//             <div className="border border-gray-200 dark:border-gray-600 rounded-xl overflow-hidden">
//               <div className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-sm text-gray-700 dark:text-gray-300 flex items-center justify-between gap-2 flex-wrap">
//                 <span>
//                   Total: {total} | Page {result.page ?? page} of {totalPages}
//                 </span>
//                 <div className="relative" ref={downloadRef}>
//                   <button
//                     type="button"
//                     onClick={() => setDownloadOpen((v) => !v)}
//                     disabled={downloading || (items.length === 0 && total === 0)}
//                     className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-400 dark:border-gray-500 bg-white dark:bg-gray-600 text-gray-700 dark:text-gray-200 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-500 disabled:opacity-50"
//                   >
//                     <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
//                     </svg>
//                     {downloading ? "Downloading…" : "Download"}
//                   </button>
//                   {downloadOpen && (
//                     <div className="absolute right-0 top-full mt-1 py-1 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg z-10 min-w-[120px]">
//                       <button
//                         type="button"
//                         onClick={() => handleDownload("pdf")}
//                         className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600"
//                       >
//                         PDF
//                       </button>
//                       <button
//                         type="button"
//                         onClick={() => handleDownload("xlsx")}
//                         className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600"
//                       >
//                         XLSX
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               </div>
//               <div className="overflow-x-auto max-h-80">
//                 <table className="min-w-full text-sm text-left text-gray-700 dark:text-gray-200">
//                   <thead className="bg-gray-100 dark:bg-gray-700 sticky top-0">
//                     <tr>
//                       <th className="px-4 py-2">ID</th>
//                       <th className="px-4 py-2">Name</th>
//                       <th className="px-4 py-2">College</th>
//                       <th className="px-4 py-2">Course</th>
//                       <th className="px-4 py-2">Year</th>
//                       <th className="px-4 py-2">Section</th>
//                       <th className="px-4 py-2">Reason</th>
//                       <th className="px-4 py-2">Status</th>
//                       <th className="px-4 py-2">Request time</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {items.length === 0 ? (
//                       <tr>
//                         <td colSpan={9} className="px-4 py-6 text-center text-gray-500">
//                           No requests found.
//                         </td>
//                       </tr>
//                     ) : (
//                       items.map((r) => (
//                         <tr key={r._id} className="border-t border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700/50">
//                           <td className="px-4 py-2">{r.student_id}</td>
//                           <td className="px-4 py-2">{r.student_name}</td>
//                           <td className="px-4 py-2">{r.college ?? "—"}</td>
//                           <td className="px-4 py-2">{r.course}</td>
//                           <td className="px-4 py-2">{r.year}</td>
//                           <td className="px-4 py-2">{r.section}</td>
//                           <td className="px-4 py-2">{r.reason}</td>
//                           <td className="px-4 py-2 font-medium">{r.status}</td>
//                           <td className="px-4 py-2">{r.request_time ? new Date(r.request_time).toLocaleString() : "—"}</td>
//                         </tr>
//                       ))
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//               {totalPages > 1 && (
//                 <div className="px-4 py-2 bg-gray-50 dark:bg-gray-700/50 flex justify-between items-center">
//                   <button
//                     type="button"
//                     onClick={() => handlePage(-1)}
//                     disabled={page <= 1}
//                     className="px-3 py-1 rounded border border-gray-300 dark:border-gray-600 disabled:opacity-50"
//                   >
//                     Previous
//                   </button>
//                   <span className="text-sm">
//                     Page {page} of {totalPages}
//                   </span>
//                   <button
//                     type="button"
//                     onClick={() => handlePage(1)}
//                     disabled={page >= totalPages}
//                     className="px-3 py-1 rounded border border-gray-300 dark:border-gray-600 disabled:opacity-50"
//                   >
//                     Next
//                   </button>
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


// import { useState, useEffect, useRef } from "react";
// import api from "../services/api";
// import * as XLSX from "xlsx";
// import { jsPDF } from "jspdf";
// import { autoTable } from "jspdf-autotable";

// const ALL_STATUS_OPTIONS = [
//   { value: "REQUESTED", label: "REQUESTED" },
//   { value: "PENDING_MENTOR", label: "PENDING_MENTOR" },
//   { value: "APPROVED_BY_MENTOR", label: "APPROVED_BY_MENTOR" },
//   { value: "REJECTED_BY_MENTOR", label: "REJECTED_BY_MENTOR" },
//   { value: "PENDING_HOD", label: "PENDING_HOD" },
//   { value: "APPROVED", label: "APPROVED" },
//   { value: "REJECTED", label: "REJECTED" },
//   { value: "LEFT_CAMPUS", label: "LEFT_CAMPUS" },
// ];

// const ALLOWED_FIELDS = {
//   SUPER_ADMIN: ["studentId", "name", "year", "course", "section", "college", "startDate", "endDate", "status", "hodIds", "mentorIds"],
//   ADMIN: ["studentId", "name", "year", "course", "section", "startDate", "endDate", "status", "hodIds", "mentorIds"],
//   HOD: ["studentId", "name", "year", "course", "section", "startDate", "endDate", "status", "mentorIds"],
//   MENTOR: ["studentId", "name", "startDate", "endDate", "status"],
// };

// export default function FilterRequestsModal({ open, onClose, role }) {

//   const [filterOptions, setFilterOptions] = useState({ hods: [], mentors: [] });
//   const [datePreset, setDatePreset] = useState("all");

//   const [filters, setFilters] = useState({
//     studentId: "",
//     name: "",
//     year: "",
//     course: "",
//     section: "",
//     college: "",
//     startDate: "",
//     endDate: "",
//     status: "",
//     hodIds: [],
//     mentorIds: []
//   });

//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [page, setPage] = useState(1);
//   const [downloadOpen, setDownloadOpen] = useState(false);
//   const [downloading, setDownloading] = useState(false);

//   const pageSize = 20;

//   const allowed = ALLOWED_FIELDS[role] || ALLOWED_FIELDS.MENTOR;
//   const hasHodCheckboxes = allowed.includes("hodIds");
//   const hasMentorCheckboxes = allowed.includes("mentorIds");

//   useEffect(() => {
//     if (open && role !== "MENTOR") {
//       api.get("/request/filter-options")
//         .then(res => {
//           const data = res.data?.data ?? res.data;
//           setFilterOptions({ hods: data?.hods ?? [], mentors: data?.mentors ?? [] });
//         })
//         .catch(() => setFilterOptions({ hods: [], mentors: [] }));
//     }
//   }, [open, role]);


//   const handleDatePreset = (preset) => {
//     setDatePreset(preset);
//     const today = new Date();
//     const format = d => d.toISOString().slice(0, 10);

//     let start = "";
//     let end = format(today);

//     if (preset === "today") start = end;
//     else if (preset === "week") { const d = new Date(); d.setDate(today.getDate() - 7); start = format(d); }
//     else if (preset === "15days") { const d = new Date(); d.setDate(today.getDate() - 15); start = format(d); }
//     else if (preset === "30days") { const d = new Date(); d.setDate(today.getDate() - 30); start = format(d); }
//     else if (preset === "all") { start = ""; end = ""; }

//     if (preset !== "custom") {
//       setFilters(f => ({ ...f, startDate: start, endDate: end }));
//     }
//   };

//   const buildPayload = (targetPage = page) => {
//     const payload = { page: targetPage, pageSize, sortBy: "request_time", sortOrder: "desc" };

//     if (filters.studentId?.trim()) payload.studentId = filters.studentId.trim();
//     if (filters.name?.trim()) payload.name = filters.name.trim();
//     if (filters.year) payload.year = Number(filters.year);
//     if (filters.course?.trim()) payload.course = filters.course.trim();
//     if (filters.section?.trim()) payload.section = filters.section.trim();
//     if (role === "SUPER_ADMIN" && filters.college?.trim()) payload.college = filters.college.trim();

//     if (filters.startDate) payload.startDate = filters.startDate;
//     if (filters.endDate) payload.endDate = filters.endDate;

//     if (filters.status) payload.statuses = [filters.status];

//     if (hasHodCheckboxes && filters.hodIds.length) payload.hodIds = filters.hodIds;
//     if (hasMentorCheckboxes && filters.mentorIds.length) payload.mentorIds = filters.mentorIds;

//     return payload;
//   };


//   const handleApply = async () => {
//     setLoading(true);
//     setError("");

//     try {
//       const res = await api.post("/request/filter", buildPayload(1));
//       setPage(1);

//       const data = res.data?.data ?? res.data;

//       setResult(Array.isArray(data)
//         ? { items: data, total: data.length, page: 1, pageSize }
//         : data);

//     } catch (err) {
//       setError(err.response?.data?.detail || "Fetch failed.");
//     }
//     finally { setLoading(false); }
//   };


//   const handleClear = () => {
//     setFilters({
//       studentId: "",
//       name: "",
//       year: "",
//       course: "",
//       section: "",
//       college: "",
//       startDate: "",
//       endDate: "",
//       status: "",
//       hodIds: [],
//       mentorIds: []
//     });
//     setDatePreset("all");
//     setResult(null);
//   };


//   const handlePage = (dir) => {
//     const next = page + dir;
//     if (next < 1) return;

//     setPage(next);
//     setLoading(true);

//     api.post("/request/filter", buildPayload(next))
//       .then(res => {
//         const data = res.data?.data ?? res.data;

//         setResult(Array.isArray(data)
//           ? { items: data, total: data.length, page: next, pageSize }
//           : data);
//       })
//       .catch(() => setError("Pagination failed."))
//       .finally(() => setLoading(false));
//   };


//   const items = result?.items ?? [];
//   const total = result?.total ?? 0;
//   const totalPages = Math.max(1, Math.ceil(total / pageSize));

//   const getStatusColor = (status) => {
//     const s = status.toUpperCase();
//     if (s.includes("REJECTED")) return "bg-red-100 text-red-700 border-red-200";
//     if (s.includes("APPROVED") || s.includes("LEFT")) return "bg-green-100 text-green-700 border-green-200";
//     if (s.includes("REQUESTED") || s.includes("PENDING")) return "bg-yellow-100 text-yellow-700 border-yellow-200";
//     return "bg-gray-100 text-gray-700 border-gray-200";
//   };

//   if (!open) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">

//       <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl max-w-6xl w-full max-h-[95vh] overflow-hidden flex flex-col">

//         {/* Header */}

//         <div className="px-8 py-5 border-b flex justify-between items-center">
//           <h3 className="text-xl font-bold">Request Filter Panel</h3>
//           <button onClick={onClose} className="text-2xl">&times;</button>
//         </div>

//         <div className="p-8 overflow-y-auto">

//           {/* Date Presets */}

//           <div className="mb-8">
//             <label className="text-xs font-bold text-gray-400 uppercase">Time Period</label>

//             <div className="flex flex-wrap gap-2 mt-3">
//               {[
//                 { label: "All Time", id: "all" },
//                 { label: "Today", id: "today" },
//                 { label: "Last Week", id: "week" },
//                 { label: "Last 15 Days", id: "15days" },
//                 { label: "Last 30 Days", id: "30days" },
//                 { label: "Custom Date", id: "custom" }
//               ].map(btn => (
//                 <button key={btn.id}
//                   onClick={() => handleDatePreset(btn.id)}
//                   className={`px-4 py-2 rounded-xl text-sm font-semibold
// ${datePreset === btn.id ? "bg-blue-600 text-white" : "bg-gray-100"}`}>
//                   {btn.label}
//                 </button>
//               ))}
//             </div>

//             {datePreset === "custom" && (
//               <div className="flex gap-4 mt-4">
//                 <input type="date"
//                   value={filters.startDate}
//                   onChange={(e) => setFilters(f => ({ ...f, startDate: e.target.value }))}
//                 />
//                 <input type="date"
//                   value={filters.endDate}
//                   onChange={(e) => setFilters(f => ({ ...f, endDate: e.target.value }))}
//                 />
//               </div>
//             )}

//           </div>


//           {/* Filter Inputs */}

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

//             {allowed.map(field => {
//               if (["startDate", "endDate", "hodIds", "mentorIds"].includes(field)) return null;

//               return (
//                 <div key={field}>
//                   <label className="text-xs font-semibold uppercase text-gray-500">{field}</label>

//                   {field === "status" ? (

//                     <select
//                       value={filters.status}
//                       onChange={(e) => setFilters(f => ({ ...f, status: e.target.value }))}
//                       className="w-full p-2 border rounded-xl">

//                       <option value="">All Statuses</option>
//                       {ALL_STATUS_OPTIONS.map(o => (
//                         <option key={o.value} value={o.value}>{o.label}</option>
//                       ))}

//                     </select>

//                   ) : (

//                     <input
//                       type="text"
//                       value={filters[field]}
//                       onChange={(e) => setFilters(f => ({ ...f, [field]: e.target.value }))}
//                       className="w-full p-2 border rounded-xl"
//                     />

//                   )}

//                 </div>
//               );
//             })}

//           </div>


//           {/* Apply Buttons */}

//           <div className="flex gap-4 mb-8">
//             <button
//               onClick={handleApply}
//               disabled={loading}
//               className="px-10 py-3 bg-blue-600 text-white rounded-xl">
//               {loading ? "Loading..." : "Apply Filters"}
//             </button>

//             <button
//               onClick={handleClear}
//               className="px-8 py-3 border rounded-xl">
//               Reset
//             </button>
//           </div>


//           {/* Results Table */}

//           {result && (

//             <div className="border rounded-2xl overflow-hidden">

//               <table className="w-full text-left">

//                 <thead className="bg-gray-100 text-xs uppercase">
//                   <tr>
//                     <th className="px-6 py-4">ID</th>
//                     <th className="px-6 py-4">Name</th>
//                     <th className="px-6 py-4">Status</th>
//                     <th className="px-6 py-4">Date</th>
//                   </tr>
//                 </thead>

//                 <tbody>

//                   {items.map(r => (
//                     <tr key={r._id}>

//                       <td className="px-6 py-4">{r.student_id}</td>
//                       <td className="px-6 py-4">{r.student_name}</td>

//                       <td className="px-6 py-4">
//                         <span className={`px-3 py-1 rounded-full text-xs border ${getStatusColor(r.status)}`}>
//                           {r.status.replace(/_/g, " ")}
//                         </span>
//                       </td>

//                       <td className="px-6 py-4">
//                         {new Date(r.request_time).toLocaleDateString()}
//                       </td>

//                     </tr>
//                   ))}

//                 </tbody>

//               </table>

//             </div>

//           )}

//         </div>

//       </div>

//     </div>
//   );
// }

// import { useState, useEffect, useRef } from "react";
// import api from "../services/api";
// import * as XLSX from "xlsx";
// import { jsPDF } from "jspdf";
// import { autoTable } from "jspdf-autotable";

// const STATUS_OPTIONS = [
//   { value: "approved", label: "Approved" },
//   { value: "rejected", label: "Rejected" },
//   { value: "pending", label: "Pending" },
//   { value: "left", label: "Left" },
// ];

// const ALL_STATUS_OPTIONS = [
//   { value: "REQUESTED", label: "REQUESTED" },
//   { value: "PENDING_MENTOR", label: "PENDING_MENTOR" },
//   { value: "APPROVED_BY_MENTOR", label: "APPROVED_BY_MENTOR" },
//   { value: "REJECTED_BY_MENTOR", label: "REJECTED_BY_MENTOR" },
//   { value: "PENDING_HOD", label: "PENDING_HOD" },
//   { value: "MENTOR_UNCHECKED", label: "MENTOR_UNCHECKED" },
//   { value: "HOD_UNCHECKED", label: "HOD_UNCHECKED" },
//   { value: "UNCHECKED", label: "UNCHECKED" },
//   { value: "APPROVED", label: "APPROVED" },
//   { value: "REJECTED", label: "REJECTED" },
//   { value: "LEFT_CAMPUS", label: "LEFT_CAMPUS" },
//   { value: "APPROVED_NOT_LEFT", label: "APPROVED_NOT_LEFT" },
// ];

// const ALLOWED_FIELDS = {
//   SUPER_ADMIN: ["studentId", "name", "year", "course", "section", "college", "startDate", "endDate", "status", "hodIds", "mentorIds"],
//   ADMIN: ["studentId", "name", "year", "course", "section", "startDate", "endDate", "status", "hodIds", "mentorIds"],
//   HOD: ["studentId", "name", "year", "course", "section", "startDate", "endDate", "status", "mentorIds"],
//   MENTOR: ["studentId", "name", "startDate", "endDate", "status"],
// };

// export default function FilterRequestsModal({ open, onClose, role }) {
//   const [filterOptions, setFilterOptions] = useState({ hods: [], mentors: [] });
//   const [filters, setFilters] = useState({
//     studentId: "",
//     name: "",
//     year: "",
//     years: [],
//     course: "",
//     courses: [],
//     section: "",
//     sections: [],
//     college: "",
//     startDate: "",
//     endDate: "",
//     status: "",
//     statuses: [],
//     hodIds: [],
//     mentorIds: [],
//   });
//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [page, setPage] = useState(1);
//   const [downloadOpen, setDownloadOpen] = useState(false);
//   const [downloading, setDownloading] = useState(false);
//   const downloadRef = useRef(null);
//   const pageSize = 20;

//   const allowed = ALLOWED_FIELDS[role] || ALLOWED_FIELDS.MENTOR;
//   const hasHodCheckboxes = allowed.includes("hodIds");
//   const hasMentorCheckboxes = allowed.includes("mentorIds");
//   const hasDateFilter = allowed.includes("startDate") && allowed.includes("endDate");

//   useEffect(() => {
//     if (open && (role === "ADMIN" || role === "HOD" || role === "SUPER_ADMIN")) {
//       api
//         .get("/request/filter-options")
//         .then((res) => {
//           const data = res.data?.data ?? res.data;
//           setFilterOptions({ hods: data?.hods ?? [], mentors: data?.mentors ?? [] });
//         })
//         .catch(() => setFilterOptions({ hods: [], mentors: [] }));
//     }
//   }, [open, role]);

//   const toDateString = (d) => d.toISOString().slice(0, 10);

//   const setDateRangePreset = (preset) => {
//     const today = new Date();
//     const todayStr = toDateString(today);
//     let startStr = todayStr;
//     let endStr = todayStr;
//     if (preset === "today") {
//       startStr = todayStr;
//       endStr = todayStr;
//     } else if (preset === "lastWeek") {
//       const start = new Date(today);
//       start.setDate(start.getDate() - 7);
//       startStr = toDateString(start);
//       endStr = todayStr;
//     } else if (preset === "last15Days") {
//       const start = new Date(today);
//       start.setDate(start.getDate() - 15);
//       startStr = toDateString(start);
//       endStr = todayStr;
//     } else if (preset === "past30Days") {
//       const start = new Date(today);
//       start.setDate(start.getDate() - 30);
//       startStr = toDateString(start);
//       endStr = todayStr;
//     }
//     setFilters((f) => ({ ...f, startDate: startStr, endDate: endStr }));
//   };

//   const buildPayload = () => {
//     const payload = { page, pageSize: pageSize, sortBy: "request_time", sortOrder: "desc" };
//     if (filters.studentId?.trim()) payload.studentId = filters.studentId.trim();
//     if (filters.name?.trim()) payload.name = filters.name.trim();
//     if (filters.year !== "" && filters.year != null) payload.year = Number(filters.year);
//     if (filters.course?.trim()) payload.course = filters.course.trim();
//     if (filters.section?.trim()) payload.section = filters.section.trim();
//     if (role === "SUPER_ADMIN" && filters.college?.trim()) payload.college = filters.college.trim();
//     if (filters.startDate?.trim()) payload.startDate = filters.startDate.trim();
//     if (filters.endDate?.trim()) payload.endDate = filters.endDate.trim();
//     if (filters.status?.trim()) payload.statuses = [filters.status.trim()];
//     if (filters.statuses?.length) payload.statuses = filters.statuses;
//     if (hasHodCheckboxes && filters.hodIds?.length) payload.hodIds = filters.hodIds;
//     if (hasMentorCheckboxes && filters.mentorIds?.length) payload.mentorIds = filters.mentorIds;
//     return payload;
//   };

//   const handleApply = async () => {
//     setError("");
//     setLoading(true);
//     setResult(null);
//     try {
//       const res = await api.post("/request/filter", buildPayload());
//       const data = res.data?.data ?? res.data;
//       setResult(Array.isArray(data) ? { items: data, total: data.length, page: 1, pageSize } : data);
//     } catch (err) {
//       setError(err.response?.data?.detail || err.response?.data?.message || "Failed to fetch filtered requests.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleClear = () => {
//     setFilters({
//       studentId: "", name: "", year: "", years: [], course: "", courses: [],
//       section: "", sections: [], college: "", startDate: "", endDate: "",
//       status: "", statuses: [], hodIds: [], mentorIds: [],
//     });
//     setResult(null);
//     setError("");
//     setPage(1);
//   };

//   const fetchAllForDownload = async () => {
//     const payload = { ...buildPayload(), page: 1, pageSize: Math.min(10000, total || 1000) };
//     const res = await api.post("/request/filter", payload);
//     const data = res.data?.data ?? res.data;
//     return Array.isArray(data) ? data : (data?.items ?? []);
//   };

//   const handleDownload = async (format) => {
//     setDownloadOpen(false);
//     if (items.length === 0 && total === 0) return;
//     setDownloading(true);
//     try {
//       const allItems = total <= pageSize ? items : await fetchAllForDownload();
//       const headers = ["Student ID", "Name", "College", "Course", "Year", "Section", "Reason", "Status", "Request time"];
//       const rows = allItems.map((r) => [
//         r.student_id ?? "", r.student_name ?? "", r.college ?? "", r.course ?? "",
//         r.year ?? "", r.section ?? "", r.reason ?? "", r.status ?? "",
//         r.request_time ? new Date(r.request_time).toLocaleString() : "—",
//       ]);
//       const filename = `filtered-requests-${new Date().toISOString().slice(0, 10)}`;

//       if (format === "xlsx") {
//         const ws = XLSX.utils.aoa_to_sheet([headers, ...rows]);
//         const wb = XLSX.utils.book_new();
//         XLSX.utils.book_append_sheet(wb, ws, "Requests");
//         XLSX.writeFile(wb, `${filename}.xlsx`);
//       } else {
//         const doc = new jsPDF({ orientation: "landscape" });
//         autoTable(doc, { head: [headers], body: rows, styles: { fontSize: 8 } });
//         doc.save(`${filename}.pdf`);
//       }
//     } catch (err) {
//       setError(err.response?.data?.detail || "Download failed.");
//     } finally {
//       setDownloading(false);
//     }
//   };

//   useEffect(() => {
//     const close = (e) => { if (downloadRef.current && !downloadRef.current.contains(e.target)) setDownloadOpen(false); };
//     document.addEventListener("click", close);
//     return () => document.removeEventListener("click", close);
//   }, []);

//   const handlePage = (dir) => {
//     const next = page + dir;
//     if (next < 1) return;
//     setPage(next);
//     setResult(null);
//     setLoading(true);
//     api.post("/request/filter", { ...buildPayload(), page: next })
//       .then((res) => {
//         const data = res.data?.data ?? res.data;
//         setResult(Array.isArray(data) ? { items: data, total: data.length, page: next, pageSize } : data);
//       })
//       .catch((err) => setError(err.response?.data?.detail || "Failed to fetch."))
//       .finally(() => setLoading(false));
//   };

//   if (!open) return null;

//   const items = result?.items ?? [];
//   const total = result?.total ?? 0;
//   const totalPages = Math.max(1, Math.ceil(total / pageSize));

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}>
//       <div
//         className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-6xl max-h-[95vh] overflow-hidden flex flex-col border border-gray-200 dark:border-gray-800"
//         onClick={(e) => e.stopPropagation()}
//       >
//         {/* Header */}
//         <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-white dark:bg-gray-900 sticky top-0 z-20">
//           <div>
//             <h3 className="text-xl font-bold text-gray-900 dark:text-white">Custom View Requests</h3>
//             <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Filter records and export data</p>
//           </div>
//           <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
//             <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           </button>
//         </div>

//         {/* Scrollable Form Area */}
//         <div className="p-4 sm:p-6 overflow-y-auto flex-1 custom-scrollbar">
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//             {allowed.includes("studentId") && (
//               <div>
//                 <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">Student ID</label>
//                 <input
//                   type="text" value={filters.studentId}
//                   onChange={(e) => setFilters((f) => ({ ...f, studentId: e.target.value }))}
//                   className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
//                   placeholder="ID"
//                 />
//               </div>
//             )}
//             {allowed.includes("name") && (
//               <div>
//                 <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">Name</label>
//                 <input
//                   type="text" value={filters.name}
//                   onChange={(e) => setFilters((f) => ({ ...f, name: e.target.value }))}
//                   className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
//                   placeholder="Full Name"
//                 />
//               </div>
//             )}
//             {allowed.includes("year") && (
//               <div>
//                 <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">Year</label>
//                 <input
//                   type="number" value={filters.year}
//                   onChange={(e) => setFilters((f) => ({ ...f, year: e.target.value }))}
//                   className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
//                 />
//               </div>
//             )}
//             {allowed.includes("course") && (
//               <div>
//                 <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">Course</label>
//                 <input
//                   type="text" value={filters.course}
//                   onChange={(e) => setFilters((f) => ({ ...f, course: e.target.value }))}
//                   className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
//                 />
//               </div>
//             )}

//             {hasDateFilter && (
//               <div className="col-span-1 sm:col-span-2 lg:col-span-4 bg-blue-50/50 dark:bg-blue-900/10 p-4 rounded-2xl border border-blue-100 dark:border-blue-900/20">
//                 <label className="block text-sm font-bold text-blue-800 dark:text-blue-300 mb-3">Date Presets</label>
//                 <div className="flex flex-wrap gap-2">
//                   {["today", "lastWeek", "last15Days", "past30Days"].map((p) => (
//                     <button
//                       key={p} type="button" onClick={() => setDateRangePreset(p)}
//                       className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-blue-500 hover:text-blue-600 transition-all active:scale-95"
//                     >
//                       {p.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {allowed.includes("startDate") && (
//               <div>
//                 <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">Start Date</label>
//                 <input type="date" value={filters.startDate} onChange={(e) => setFilters(f => ({ ...f, startDate: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 transition-all outline-none" />
//               </div>
//             )}
//             {allowed.includes("endDate") && (
//               <div>
//                 <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">End Date</label>
//                 <input type="date" value={filters.endDate} onChange={(e) => setFilters(f => ({ ...f, endDate: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 transition-all outline-none" />
//               </div>
//             )}
//             {allowed.includes("status") && (
//               <div>
//                 <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5 ml-1">Status</label>
//                 <select value={filters.status} onChange={(e) => setFilters(f => ({ ...f, status: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 transition-all outline-none">
//                   <option value="">All Statuses</option>
//                   <optgroup label="Basic">{STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</optgroup>
//                   <optgroup label="System">{ALL_STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</optgroup>
//                 </select>
//               </div>
//             )}
//           </div>

//           <div className="flex flex-wrap gap-3 mb-8">
//             <button onClick={handleApply} disabled={loading} className="px-8 py-3 rounded-xl bg-blue-600 text-white font-bold shadow-lg shadow-blue-200 dark:shadow-none hover:bg-blue-700 transition-all disabled:opacity-50">
//               {loading ? "Searching..." : "Apply Filters"}
//             </button>
//             <button onClick={handleClear} className="px-6 py-3 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400 font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
//               Clear
//             </button>
//           </div>

//           {/* Results Area */}
//           {result !== null && (
//             <div className="space-y-4">
//               <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-800">
//                 <div className="text-sm font-semibold text-gray-600 dark:text-gray-300">Found <span className="text-blue-600">{total}</span> records</div>
//                 <div className="relative" ref={downloadRef}>
//                   <button 
//                     onClick={() => setDownloadOpen(!downloadOpen)} 
//                     disabled={downloading || total === 0}
//                     className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold hover:bg-emerald-700 transition-all"
//                   >
//                     <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
//                     {downloading ? "Exporting..." : "Download"}
//                   </button>
//                   {downloadOpen && (
//                     <div className="absolute right-0 top-full mt-2 w-32 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden z-30">
//                       <button onClick={() => handleDownload("pdf")} className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">PDF Report</button>
//                       <button onClick={() => handleDownload("xlsx")} className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">Excel Sheet</button>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               <div className="border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden overflow-x-auto shadow-sm">
//                 <table className="w-full text-sm text-left">
//                   <thead className="bg-gray-50 dark:bg-gray-800 text-[10px] uppercase tracking-widest text-gray-500 font-bold sticky top-0">
//                     <tr>
//                       <th className="px-6 py-4">Student</th>
//                       <th className="px-6 py-4">Course/Year</th>
//                       <th className="px-6 py-4">Reason</th>
//                       <th className="px-6 py-4">Status</th>
//                       <th className="px-6 py-4">Time</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-gray-100 dark:divide-gray-800 bg-white dark:bg-gray-900">
//                     {items.length === 0 ? (
//                       <tr><td colSpan={5} className="px-6 py-10 text-center text-gray-400">No records matching these filters.</td></tr>
//                     ) : (
//                       items.map((r) => (
//                         <tr key={r._id} className="hover:bg-blue-50/20 dark:hover:bg-blue-900/5 transition-colors">
//                           <td className="px-6 py-4">
//                             <div className="font-bold text-gray-900 dark:text-white">{r.student_name}</div>
//                             <div className="text-[10px] text-gray-400">{r.student_id}</div>
//                           </td>
//                           <td className="px-6 py-4">
//                             <div className="text-gray-700 dark:text-gray-300">{r.course}</div>
//                             <div className="text-[10px] text-gray-500">Year {r.year} | {r.section}</div>
//                           </td>
//                           <td className="px-6 py-4 text-gray-600 dark:text-gray-400 max-w-xs truncate">{r.reason}</td>
//                           <td className="px-6 py-4">
//                             <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-tight ${
//                               r.status.toLowerCase().includes('approved') ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
//                               r.status.toLowerCase().includes('reject') ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
//                               'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
//                             }`}>
//                               {r.status}
//                             </span>
//                           </td>
//                           <td className="px-6 py-4 text-[11px] text-gray-400 whitespace-nowrap">
//                             {r.request_time ? new Date(r.request_time).toLocaleDateString() : "—"}
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Pagination Footer */}
//         {totalPages > 1 && (
//           <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between bg-white dark:bg-gray-900">
//             <button disabled={page <= 1} onClick={() => handlePage(-1)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-25 transition-colors">
//               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
//             </button>
//             <span className="text-xs font-bold text-gray-500 uppercase">Page {page} of {totalPages}</span>
//             <button disabled={page >= totalPages} onClick={() => handlePage(1)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-25 transition-colors">
//               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import { useState, useEffect, useRef } from "react";
import api from "../services/api";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable";

const STATUS_OPTIONS = [
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "pending", label: "Pending" },
  { value: "left", label: "Left" },
];

const ALL_STATUS_OPTIONS = [
  { value: "REQUESTED", label: "REQUESTED" },
  { value: "PENDING_MENTOR", label: "PENDING_MENTOR" },
  { value: "APPROVED_BY_MENTOR", label: "APPROVED_BY_MENTOR" },
  { value: "REJECTED_BY_MENTOR", label: "REJECTED_BY_MENTOR" },
  { value: "PENDING_HOD", label: "PENDING_HOD" },
  { value: "MENTOR_UNCHECKED", label: "MENTOR_UNCHECKED" },
  { value: "HOD_UNCHECKED", label: "HOD_UNCHECKED" },
  { value: "UNCHECKED", label: "UNCHECKED" },
  { value: "APPROVED", label: "APPROVED" },
  { value: "REJECTED", label: "REJECTED" },
  { value: "LEFT_CAMPUS", label: "LEFT_CAMPUS" },
  { value: "APPROVED_NOT_LEFT", label: "APPROVED_NOT_LEFT" },
];

const ALLOWED_FIELDS = {
  SUPER_ADMIN: ["studentId", "name", "year", "course", "section", "college", "startDate", "endDate", "status", "hodIds", "mentorIds"],
  ADMIN: ["studentId", "name", "year", "course", "section", "startDate", "endDate", "status", "hodIds", "mentorIds"],
  HOD: ["studentId", "name", "year", "course", "section", "startDate", "endDate", "status", "mentorIds"],
  MENTOR: ["studentId", "name", "startDate", "endDate", "status"],
};

export default function FilterRequestsModal({ open, onClose, role }) {
  const [filterOptions, setFilterOptions] = useState({ hods: [], mentors: [] });
  const [filters, setFilters] = useState({
    studentId: "",
    name: "",
    year: "",
    years: [],
    course: "",
    courses: [],
    section: "",
    sections: [],
    college: "",
    startDate: "",
    endDate: "",
    status: "",
    statuses: [],
    hodIds: [],
    mentorIds: [],
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const downloadRef = useRef(null);
  const pageSize = 20;

  const allowed = ALLOWED_FIELDS[role] || ALLOWED_FIELDS.MENTOR;
  const hasHodCheckboxes = allowed.includes("hodIds");
  const hasMentorCheckboxes = allowed.includes("mentorIds");
  const hasDateFilter = allowed.includes("startDate") && allowed.includes("endDate");

  useEffect(() => {
    if (open && (role === "ADMIN" || role === "HOD" || role === "SUPER_ADMIN")) {
      api
        .get("/request/filter-options")
        .then((res) => {
          const data = res.data?.data ?? res.data;
          setFilterOptions({ hods: data?.hods ?? [], mentors: data?.mentors ?? [] });
        })
        .catch(() => setFilterOptions({ hods: [], mentors: [] }));
    }
  }, [open, role]);

  const toDateString = (d) => d.toISOString().slice(0, 10);

  const setDateRangePreset = (preset) => {
    const today = new Date();
    const todayStr = toDateString(today);
    let startStr = todayStr;
    let endStr = todayStr;
    if (preset === "today") {
      startStr = todayStr;
    } else if (preset === "lastWeek") {
      const start = new Date(today);
      start.setDate(start.getDate() - 7);
      startStr = toDateString(start);
    } else if (preset === "last15Days") {
      const start = new Date(today);
      start.setDate(start.getDate() - 15);
      startStr = toDateString(start);
    } else if (preset === "past30Days") {
      const start = new Date(today);
      start.setDate(start.getDate() - 30);
      startStr = toDateString(start);
    }
    setFilters((f) => ({ ...f, startDate: startStr, endDate: endStr }));
  };

  const buildPayload = () => {
    const payload = { page, pageSize, sortBy: "request_time", sortOrder: "desc" };
    if (filters.studentId?.trim()) payload.studentId = filters.studentId.trim();
    if (filters.name?.trim()) payload.name = filters.name.trim();
    if (filters.year !== "" && filters.year != null) payload.year = Number(filters.year);
    if (filters.course?.trim()) payload.course = filters.course.trim();
    if (filters.section?.trim()) payload.section = filters.section.trim();
    if (role === "SUPER_ADMIN" && filters.college?.trim()) payload.college = filters.college.trim();
    if (filters.startDate?.trim()) payload.startDate = filters.startDate.trim();
    if (filters.endDate?.trim()) payload.endDate = filters.endDate.trim();
    if (filters.status?.trim()) payload.statuses = [filters.status.trim()];
    if (filters.statuses?.length) payload.statuses = filters.statuses;
    if (hasHodCheckboxes && filters.hodIds?.length) payload.hodIds = filters.hodIds;
    if (hasMentorCheckboxes && filters.mentorIds?.length) payload.mentorIds = filters.mentorIds;
    return payload;
  };

  const handleApply = async () => {
    setError("");
    setLoading(true);
    setResult(null);
    try {
      const res = await api.post("/request/filter", buildPayload());
      const data = res.data?.data ?? res.data;
      setResult(Array.isArray(data) ? { items: data, total: data.length, page: 1, pageSize } : data);
    } catch (err) {
      setError(err.response?.data?.detail || err.response?.data?.message || "Failed to fetch filtered requests.");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setFilters({
      studentId: "",
      name: "",
      year: "",
      years: [],
      course: "",
      courses: [],
      section: "",
      sections: [],
      college: "",
      startDate: "",
      endDate: "",
      status: "",
      statuses: [],
      hodIds: [],
      mentorIds: [],
    });
    setResult(null);
    setError("");
    setPage(1);
  };

  const fetchAllForDownload = async () => {
    const payload = { ...buildPayload(), page: 1, pageSize: Math.min(10000, total || 1000) };
    const res = await api.post("/request/filter", payload);
    const data = res.data?.data ?? res.data;
    return Array.isArray(data) ? data : (data?.items ?? []);
  };

  const handleDownload = async (format) => {
    setDownloadOpen(false);
    if (items.length === 0 && total === 0) return;
    setDownloading(true);
    try {
      const allItems = total <= pageSize ? items : await fetchAllForDownload();
      const headers = ["Student ID", "Name", "College", "Course", "Year", "Section", "Reason", "Status", "Request time"];
      const rows = allItems.map((r) => [
        r.student_id ?? "",
        r.student_name ?? "",
        r.college ?? "",
        r.course ?? "",
        r.year ?? "",
        r.section ?? "",
        r.reason ?? "",
        r.status ?? "",
        r.request_time ? new Date(r.request_time).toLocaleString() : "—",
      ]);

      const filename = `filtered-requests-${new Date().toISOString().slice(0, 10)}`;

      if (format === "xlsx") {
        const ws = XLSX.utils.aoa_to_sheet([headers, ...rows]);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Requests");
        XLSX.writeFile(wb, `${filename}.xlsx`);
      } else {
        const doc = new jsPDF({ orientation: "landscape" });
        autoTable(doc, {
          head: [headers],
          body: rows,
          styles: { fontSize: 8 },
        });
        doc.save(`${filename}.pdf`);
      }
    } catch (err) {
      setError(err.response?.data?.detail || "Download failed.");
    } finally {
      setDownloading(false);
    }
  };

  useEffect(() => {
    const close = (e) => {
      if (downloadRef.current && !downloadRef.current.contains(e.target)) setDownloadOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const handlePage = (dir) => {
    const next = page + dir;
    if (next < 1) return;
    setPage(next);
    setResult(null);
    setLoading(true);
    setError("");
    api
      .post("/request/filter", { ...buildPayload(), page: next })
      .then((res) => {
        const data = res.data?.data ?? res.data;
        setResult(Array.isArray(data) ? { items: data, total: data.length, page: next, pageSize } : data);
      })
      .catch((err) => setError(err.response?.data?.detail || "Failed to fetch."))
      .finally(() => setLoading(false));
  };

  if (!open) return null;

  const items = result?.items ?? [];
  const total = result?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4" onClick={onClose}>
      <div
        className="bg-white dark:bg-gray-900 w-full max-w-6xl h-full sm:h-auto sm:max-h-[90vh] rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-white dark:bg-gray-900 sticky top-0 z-10">
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Custom View</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">Filter and export student requests</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto flex-1 scrollbar-thin scrollbar-thumb-gray-300 dark:scroll-bar-thumb-gray-700">
          {/* Filters Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {allowed.includes("studentId") && (
              <FilterField label="Student ID">
                <input
                  type="text"
                  value={filters.studentId}
                  onChange={(e) => setFilters((f) => ({ ...f, studentId: e.target.value }))}
                  className="input-style"
                  placeholder="e.g. 2455"
                />
              </FilterField>
            )}
            {allowed.includes("name") && (
              <FilterField label="Student Name">
                <input
                  type="text"
                  value={filters.name}
                  onChange={(e) => setFilters((f) => ({ ...f, name: e.target.value }))}
                  className="input-style"
                  placeholder="Full name"
                />
              </FilterField>
            )}
            {allowed.includes("year") && (
              <FilterField label="Year">
                <input
                  type="number"
                  value={filters.year}
                  onChange={(e) => setFilters((f) => ({ ...f, year: e.target.value }))}
                  className="input-style"
                  placeholder="1-4"
                />
              </FilterField>
            )}
             {allowed.includes("status") && (
              <FilterField label="Current Status">
                <select
                  value={filters.status}
                  onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}
                  className="input-style"
                >
                  <option value="">All Statuses</option>
                  <optgroup label="Quick Filters">
                    {STATUS_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </optgroup>
                  <optgroup label="System States">
                    {ALL_STATUS_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </optgroup>
                </select>
              </FilterField>
            )}
            
            {/* Date Presets - Full Width on Mobile */}
            {hasDateFilter && (
              <div className="sm:col-span-2 lg:col-span-4 bg-gray-50 dark:bg-gray-800/50 p-3 rounded-xl">
                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Quick Date Ranges
                </label>
                <div className="flex flex-wrap gap-2">
                  {["today", "lastWeek", "last15Days", "past30Days"].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDateRangePreset(preset)}
                      className="px-3 py-1.5 rounded-lg text-sm font-medium border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:border-blue-500 hover:text-blue-500 transition-all"
                    >
                      {preset.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {allowed.includes("startDate") && (
              <FilterField label="Start Date">
                <input
                  type="date"
                  value={filters.startDate}
                  onChange={(e) => setFilters((f) => ({ ...f, startDate: e.target.value }))}
                  className="input-style"
                />
              </FilterField>
            )}
            {allowed.includes("endDate") && (
              <FilterField label="End Date">
                <input
                  type="date"
                  value={filters.endDate}
                  onChange={(e) => setFilters((f) => ({ ...f, endDate: e.target.value }))}
                  className="input-style"
                />
              </FilterField>
            )}
          </div>

          {/* HOD/Mentor Checkboxes */}
          {(hasHodCheckboxes || hasMentorCheckboxes) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {hasHodCheckboxes && filterOptions.hods?.length > 0 && (
                <CheckboxGroup 
                  label="Filter by HOD" 
                  options={filterOptions.hods} 
                  selected={filters.hodIds}
                  onChange={(id, checked) => setFilters(f => ({
                    ...f, 
                    hodIds: checked ? [...(f.hodIds || []), id] : (f.hodIds || []).filter(i => i !== id)
                  }))}
                />
              )}
              {hasMentorCheckboxes && filterOptions.mentors?.length > 0 && (
                <CheckboxGroup 
                  label="Filter by Mentor" 
                  options={filterOptions.mentors} 
                  selected={filters.mentorIds}
                   onChange={(id, checked) => setFilters(f => ({
                    ...f, 
                    mentorIds: checked ? [...(f.mentorIds || []), id] : (f.mentorIds || []).filter(i => i !== id)
                  }))}
                />
              )}
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 text-red-600 dark:text-red-400 text-sm flex items-center gap-3">
              <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button
              type="button"
              onClick={handleApply}
              disabled={loading}
              className="flex-1 sm:flex-none px-8 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100 shadow-lg shadow-blue-500/20"
            >
              {loading ? "Searching..." : "Apply Filters"}
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="px-6 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
            >
              Reset
            </button>
          </div>

          {/* Results Section */}
          {result !== null && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <h4 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  Search Results
                  <span className="px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-xs text-gray-500">{total} found</span>
                </h4>
                
                <div className="relative inline-block" ref={downloadRef}>
                  <button
                    type="button"
                    onClick={() => setDownloadOpen(!downloadOpen)}
                    disabled={downloading || total === 0}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/30 font-semibold hover:bg-emerald-100 transition-all disabled:opacity-50"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    {downloading ? "Preparing..." : "Export"}
                  </button>
                  {downloadOpen && (
                    <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl z-20 py-2 overflow-hidden">
                      <button onClick={() => handleDownload("pdf")} className="download-item">PDF Document</button>
                      <button onClick={() => handleDownload("xlsx")} className="download-item">Excel Sheet</button>
                    </div>
                  )}
                </div>
              </div>

              <div className="border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden bg-white dark:bg-gray-900">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400">
                      <tr>
                        <th className="th-style">Student</th>
                        <th className="th-style">Course Info</th>
                        <th className="th-style">Reason</th>
                        <th className="th-style">Status</th>
                        <th className="th-style">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {items.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-6 py-12 text-center text-gray-400 italic">
                            No matching requests found for the selected filters.
                          </td>
                        </tr>
                      ) : (
                        items.map((r) => (
                          <tr key={r._id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="font-bold text-gray-900 dark:text-white">{r.student_name}</div>
                              <div className="text-xs text-gray-500">{r.student_id}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-gray-700 dark:text-gray-300">{r.course} - {r.year} Yr</div>
                              <div className="text-xs text-gray-500">Sec: {r.section} | {r.college}</div>
                            </td>
                            <td className="px-6 py-4 max-w-xs truncate text-gray-600 dark:text-gray-400">
                              {r.reason}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`status-pill status-${r.status?.toLowerCase()}`}>
                                {r.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-500">
                              {r.request_time ? new Date(r.request_time).toLocaleDateString() : "—"}
                              <br />
                              {r.request_time ? new Date(r.request_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ""}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {totalPages > 1 && (
                  <div className="p-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between bg-gray-50/50 dark:bg-gray-800/20">
                    <button
                      onClick={() => handlePage(-1)}
                      disabled={page <= 1}
                      className="pagination-btn"
                    >
                      Previous
                    </button>
                    <span className="text-xs font-bold text-gray-500">
                      PAGE {page} / {totalPages}
                    </span>
                    <button
                      onClick={() => handlePage(1)}
                      disabled={page >= totalPages}
                      className="pagination-btn"
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .input-style {
          @apply w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all;
        }
        .th-style {
          @apply px-6 py-3 font-semibold uppercase tracking-wider text-[10px];
        }
        .download-item {
          @apply w-full px-4 py-2.5 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors;
        }
        .pagination-btn {
          @apply px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-semibold hover:bg-white dark:hover:bg-gray-700 disabled:opacity-30 transition-all;
        }
        .status-pill {
          @apply px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide;
        }
        .status-approved { @apply bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400; }
        .status-rejected { @apply bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400; }
        .status-pending { @apply bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400; }
      `}</style>
    </div>
  );
}

// Sub-components for cleaner code
function FilterField({ label, children }) {
  return (
    <div>
      <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-tighter mb-1.5 ml-1">
        {label}
      </label>
      {children}
    </div>
  );
}

function CheckboxGroup({ label, options, selected, onChange }) {
  return (
    <div className="flex flex-col">
      <label className="text-sm font-bold text-gray-900 dark:text-white mb-3">{label}</label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30 max-h-40 overflow-y-auto">
        {options.map((opt) => (
          <label key={opt.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white dark:hover:bg-gray-800 transition-all cursor-pointer group">
            <input
              type="checkbox"
              checked={selected?.includes(opt.id) ?? false}
              onChange={(e) => onChange(opt.id, e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <div className="flex flex-col">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover:text-blue-500 transition-colors">{opt.name}</span>
              <span className="text-[10px] text-gray-400">{opt.id}</span>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}