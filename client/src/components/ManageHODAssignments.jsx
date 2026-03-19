// import { useEffect, useState } from "react";
// import api from "../services/api";

// export default function ManageHODAssignments({ onClose }) {
//   const [college, setCollege] = useState("");
//   const [faculty, setFaculty] = useState([]);
//   const [selectedFaculty, setSelectedFaculty] = useState("");
//   const [years, setYears] = useState([]);
//   const [courses, setCourses] = useState([]);
//   const [loading, setLoading] = useState(false);

//   /* ================= FETCH FACULTY AFTER COLLEGE ================= */
//   const fetchFaculty = async (selectedCollege) => {
//     try {
//       setLoading(true);
//       const res = await api.get(`/faculty/college/${selectedCollege}`);
//       setFaculty(res.data?.data || []);
//     } catch (e) {
//       alert("Failed to load faculty");
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ================= HANDLERS ================= */
//   const toggleYear = (y) => {
//     setYears((p) =>
//       p.includes(y) ? p.filter((x) => x !== y) : [...p, y]
//     );
//   };

//   const toggleCourse = (c) => {
//     setCourses((p) =>
//       p.includes(c) ? p.filter((x) => x !== c) : [...p, c]
//     );
//   };

//   /* ================= SUBMIT ================= */
//   const assignHOD = async () => {
//     if (!college || !selectedFaculty || years.length === 0 || courses.length === 0) {
//       alert("Please select college, faculty, years and courses");
//       return;
//     }

//     try {
//       await api.post("/hod/assign", {
//         faculty_id: selectedFaculty,
//         college,
//         years,
//         courses
//       });

//       alert("✅ HOD assigned successfully");

//       // reset
//       setSelectedFaculty("");
//       setYears([]);
//       setCourses([]);
//     } catch (e) {
//       alert(e.response?.data?.detail || "HOD assignment failed");
//     }
//   };

//   /* ================= UI ================= */
//   return (
//     <div className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-lg border p-8">

//       {/* ❌ CLOSE */}
//       {onClose && (
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-2xl font-bold"
//         >
//           ×
//         </button>
//       )}

//       <h3 className="text-xl font-extrabold mb-6">HOD Assignment</h3>

//       {/* COLLEGE */}
//       <select
//         value={college}
//         onChange={(e) => {
//           setCollege(e.target.value);
//           setSelectedFaculty("");
//           setFaculty([]);
//           fetchFaculty(e.target.value);
//         }}
//         className="w-full px-4 py-3 rounded-xl border mb-4 font-semibold"
//       >
//         <option value="">Select College</option>
//         {["KMIT", "NGIT", "KMEC"].map((c) => (
//           <option key={c} value={c}>{c}</option>
//         ))}
//       </select>

//       {/* FACULTY LIST */}
//       {college && (
//         <select
//           value={selectedFaculty}
//           onChange={(e) => setSelectedFaculty(e.target.value)}
//           className="w-full px-4 py-3 rounded-xl border mb-6 font-semibold"
//         >
//           <option value="">Select Faculty</option>
//           {faculty.map((f) => (
//             <option key={f._id} value={f._id}>
//               {f.name} ({f._id})
//             </option>
//           ))}
//         </select>
//       )}

//       {/* YEARS */}
//       <div className="mb-6">
//         <p className="font-bold mb-2">Assign Years</p>
//         {[1, 2, 3, 4].map((y) => (
//           <label key={y} className="block text-sm">
//             <input
//               type="checkbox"
//               checked={years.includes(y)}
//               onChange={() => toggleYear(y)}
//             />{" "}
//             Year {y}
//           </label>
//         ))}
//       </div>

//       {/* COURSES */}
//       <div className="mb-6">
//         <p className="font-bold mb-2">Assign Courses</p>
//         {["CSE", "CSM", "ECE", "IT"].map((c) => (
//           <label key={c} className="block text-sm">
//             <input
//               type="checkbox"
//               checked={courses.includes(c)}
//               onChange={() => toggleCourse(c)}
//             />{" "}
//             {c}
//           </label>
//         ))}
//       </div>

//       <button
//         onClick={assignHOD}
//         disabled={loading}
//         className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold disabled:opacity-50"
//       >
//         Assign HOD
//       </button>
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import api from "../services/api";
import { 
  XMarkIcon, 
  UserPlusIcon, 
  AcademicCapIcon, 
  BookOpenIcon,
  CalendarIcon 
} from "@heroicons/react/24/outline";

export default function ManageHODAssignments({ onClose }) {
  const [college, setCollege] = useState("");
  const [faculty, setFaculty] = useState([]);
  const [selectedFaculty, setSelectedFaculty] = useState("");
  const [years, setYears] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchFaculty = async (selectedCollege) => {
    try {
      setLoading(true);
      const res = await api.get(`/faculty/college/${selectedCollege}`);
      setFaculty(res.data?.data || []);
    } catch (e) {
      alert("Failed to load faculty");
    } finally {
      setLoading(false);
    }
  };

  const toggleYear = (y) => {
    setYears((p) => p.includes(y) ? p.filter((x) => x !== y) : [...p, y]);
  };

  const toggleCourse = (c) => {
    setCourses((p) => p.includes(c) ? p.filter((x) => x !== c) : [...p, c]);
  };

  const assignHOD = async () => {
    if (!college || !selectedFaculty || years.length === 0 || courses.length === 0) {
      alert("Please select college, faculty, years and courses");
      return;
    }

    try {
      await api.post("/hod/assign", {
        faculty_id: selectedFaculty,
        college,
        years,
        courses
      });
      alert("✅ HOD assigned successfully");
      setSelectedFaculty("");
      setYears([]);
      setCourses([]);
    } catch (e) {
      alert(e.response?.data?.detail || "HOD assignment failed");
    }
  };

  return (
    <div className="relative bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden max-w-lg mx-auto">
      
      {/* HEADER */}
      <div className="bg-indigo-900 px-8 py-6 text-white flex justify-between items-center">
        <div className="flex items-center gap-3">
          <UserPlusIcon className="w-6 h-6 text-indigo-300" />
          <h3 className="text-xl font-black uppercase tracking-tight">HOD Assignment</h3>
        </div>
        {onClose && (
          <button onClick={onClose} className="hover:rotate-90 transition-transform p-1 bg-white/10 rounded-full">
            <XMarkIcon className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="p-8">
        {/* COLLEGE SELECTION */}
        <div className="mb-6">
          <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-2 block ml-1">College Instance</label>
          <div className="relative">
            <AcademicCapIcon className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-indigo-600" />
            <select
              value={college}
              onChange={(e) => {
                setCollege(e.target.value);
                setSelectedFaculty("");
                setFaculty([]);
                fetchFaculty(e.target.value);
              }}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:border-indigo-500 dark:text-white font-bold outline-none transition-all appearance-none"
            >
              <option value="">Select College</option>
              {["KMIT", "NGIT", "KMEC"].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        {/* FACULTY SELECTION */}
        {college && (
          <div className="mb-8 animate-fade-in">
            <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-2 block ml-1">Assign To Faculty</label>
            <select
              value={selectedFaculty}
              onChange={(e) => setSelectedFaculty(e.target.value)}
              className="w-full px-4 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:border-indigo-500 dark:text-white font-bold outline-none transition-all"
            >
              <option value="">Select Faculty Member</option>
              {faculty.map((f) => (
                <option key={f._id} value={f._id}>
                  {f.name} ({f._id})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* SELECTION GRID (YEARS & COURSES) */}
        <div className="grid grid-cols-2 gap-6 mb-10">
          {/* YEARS */}
          <div>
            <div className="flex items-center gap-2 mb-4">
                <CalendarIcon className="w-4 h-4 text-indigo-600" />
                <p className="text-xs font-black uppercase text-gray-800 dark:text-gray-200">Years</p>
            </div>
            <div className="space-y-2">
              {[1, 2, 3, 4].map((y) => (
                <label key={y} className="flex items-center gap-3 group cursor-pointer">
                  <input
                    type="checkbox"
                    className="hidden"
                    checked={years.includes(y)}
                    onChange={() => toggleYear(y)}
                  />
                  <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${years.includes(y) ? "bg-indigo-600 border-indigo-600" : "border-gray-200 dark:border-gray-600"}`}>
                    {years.includes(y) && <div className="w-2 h-2 bg-white rounded-full" />}
                  </div>
                  <span className={`text-sm font-bold ${years.includes(y) ? "text-indigo-600" : "text-gray-500"}`}>Year {y}</span>
                </label>
              ))}
            </div>
          </div>

          {/* COURSES */}
          <div>
            <div className="flex items-center gap-2 mb-4">
                <BookOpenIcon className="w-4 h-4 text-indigo-600" />
                <p className="text-xs font-black uppercase text-gray-800 dark:text-gray-200">Courses</p>
            </div>
            <div className="space-y-2">
              {["CSE", "CSM", "ECE", "IT"].map((c) => (
                <label key={c} className="flex items-center gap-3 group cursor-pointer">
                  <input
                    type="checkbox"
                    className="hidden"
                    checked={courses.includes(c)}
                    onChange={() => toggleCourse(c)}
                  />
                  <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${courses.includes(c) ? "bg-indigo-600 border-indigo-600" : "border-gray-200 dark:border-gray-600"}`}>
                    {courses.includes(c) && <div className="w-2 h-2 bg-white rounded-full" />}
                  </div>
                  <span className={`text-sm font-bold ${courses.includes(c) ? "text-indigo-600" : "text-gray-500"}`}>{c}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <button
          onClick={assignHOD}
          disabled={loading}
          className="w-full py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black uppercase tracking-widest shadow-lg shadow-indigo-200 dark:shadow-none transition-all active:scale-95 disabled:opacity-50"
        >
          {loading ? "Processing..." : "Confirm Assignment"}
        </button>
      </div>
    </div>
  );
}