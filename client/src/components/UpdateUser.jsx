// import { useState, useRef, useEffect } from "react";
// import api from "../services/api";

// const EMPTY_FORM = {};

// export default function UpdateUser() {
//   const [role, setRole] = useState("");
//   const [searchId, setSearchId] = useState("");
//   const [lockedId, setLockedId] = useState(null);

//   const [form, setForm] = useState(EMPTY_FORM);
//   const [originalForm, setOriginalForm] = useState(EMPTY_FORM);

//   const [status, setStatus] = useState("");
//   const [success, setSuccess] = useState(false);

//   const alertRef = useRef(null);
//   const loggedInRole = localStorage.getItem("role");

//   useEffect(() => {
//     setSearchId("");
//     setLockedId(null);
//     setForm(EMPTY_FORM);
//     setOriginalForm(EMPTY_FORM);
//     setStatus("");
//     setSuccess(false);
//   }, [role]);

//   const scrollAlert = () => {
//     setTimeout(() => {
//       alertRef.current?.scrollIntoView({
//         behavior: "smooth",
//         block: "center",
//       });
//     }, 100);
//   };

//   const fetchUrl = (id) => {
//     if (role === "ADMIN") return `/admin/${id}`;
//     if (role === "STUDENT") return `/student/${id}`;
//     if (role === "FACULTY") return `/faculty/${id}`;
//     if (role === "GUARD") return `/guard/${id}`;
//   };

//   const submitUrl = () => {
//     if (role === "STUDENT") return `/student/admin/update/${lockedId}`;
//     return `/${role.toLowerCase()}/update/${lockedId}`;
//   };

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     if (name === "id") {
//       setSearchId(value);
//       return;
//     }

//     if (type === "checkbox") {
//       const list = form[name] || [];
//       setForm({
//         ...form,
//         [name]: checked
//           ? [...list, value]
//           : list.filter((v) => v !== value),
//       });
//       return;
//     }

//     setForm({ ...form, [name]: value });
//   };

//   const loadUser = async () => {
//     setStatus("");
//     setSuccess(false);

//     if (!searchId.trim()) {
//       setStatus("Please enter User ID");
//       scrollAlert();
//       return;
//     }

//     if (loggedInRole === "ADMIN" && role === "ADMIN") {
//       setStatus("Admins cannot update other admins");
//       scrollAlert();
//       return;
//     }

//     try {
//       const res = await api.get(fetchUrl(searchId));
//       const data = res.data.data || res.data;

//       const resolvedId = data._id || data.id || searchId;

//       setLockedId(resolvedId);
//       setSearchId(resolvedId);
//       setForm(data);
//       setOriginalForm(data);

//       setSuccess(true);
//       setStatus("User loaded successfully");
//     } catch {
//       setSuccess(false);
//       setStatus("User not found");
//     }

//     scrollAlert();
//   };

//   const fieldsChanged =
//     JSON.stringify(form) !== JSON.stringify(originalForm);

//   const idMismatch = lockedId && searchId !== lockedId;

//   const adminBlocked =
//     loggedInRole === "ADMIN" && role === "ADMIN";

//   const canSubmit =
//     lockedId && !idMismatch && !adminBlocked && fieldsChanged;

//   const submit = async () => {
//     setStatus("");
//     setSuccess(false);

//     if (!canSubmit) {
//       setStatus("No changes to update");
//       scrollAlert();
//       return;
//     }

//     try {
//       const payload = { ...form };
//       delete payload.id;
//       delete payload._id;
//       delete payload.password_hash;
//       delete payload.face_id;
//       delete payload.created_by;

//       if (role === "STUDENT" && payload.year !== undefined && payload.year !== "") {
//         payload.year = parseInt(payload.year, 10);
//       }

//       if (role === "FACULTY" && Array.isArray(payload.years)) {
//         payload.years = payload.years.map((y) => parseInt(y, 10));
//       }

//       await api.put(submitUrl(), payload);

//       setOriginalForm(form);
//       setSuccess(true);
//       setStatus("User updated successfully");
//     } catch {
//       setSuccess(false);
//       setStatus("Update failed");
//     }

//     scrollAlert();
//   };

//   return (
//     <div className="max-w-3xl mx-auto">
//       {status && (
//         <div
//           ref={alertRef}
//           className={`
//             mx-auto mb-6
//             flex items-center gap-3
//             px-6 py-4
//             rounded-lg
//             border
//             shadow-md
//             text-base font-semibold
//             max-w-xl
//             justify-center
//             ${
//               success
//                 ? "bg-green-100 text-green-800 border-green-400 dark:bg-green-900/40 dark:text-green-200 dark:border-green-500"
//                 : "bg-red-100 text-red-800 border-red-400 dark:bg-red-900/40 dark:text-red-200 dark:border-red-500"
//             }
//           `}
//         >
//           <span className="text-xl">{success ? "✓" : "⚠️"}</span>
//           <span>{status}</span>
//         </div>
//       )}

//       <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8">
//         <div className="mb-8 bg-gray-500 rounded-lg py-3 text-center">
//           <h2 className="text-lg font-semibold text-white">
//             Update User
//           </h2>
//         </div>

//         <div className="mb-6">
//           <label className="block mb-2 font-medium dark:text-white">
//             Role <span className="text-red-500">*</span>
//           </label>
//           <select
//             value={role}
//             onChange={(e) => setRole(e.target.value)}
//             className="px-4 py-2 bg-gray-100 dark:bg-gray-700 dark:text-white rounded text-gray-700 w-full"
//           >
//             <option value="">Select Role</option>
//             <option value="STUDENT">Student</option>
//             <option value="FACULTY">Faculty</option>
//             <option value="GUARD">Guard</option>
//             {loggedInRole === "SUPER_ADMIN" && (
//               <option value="ADMIN">Admin</option>
//             )}
//           </select>
//         </div>

//         <div className="mb-4">
//           <label className="block mb-2 font-medium dark:text-white">
//             User ID <span className="text-red-500">*</span>
//           </label>
//           <input
//             name="id"
//             value={searchId}
//             onChange={handleChange}
//             className={`px-4 py-2 bg-gray-100 dark:bg-gray-700 dark:text-white rounded w-full ${
//               idMismatch ? "border border-red-500" : ""
//             }`}
//           />
//         </div>

//         <button
//           onClick={loadUser}
//           className="px-6 py-2 rounded-lg bg-gray-600 text-white hover:bg-gray-700"
//         >
//           Find User
//         </button>

//         {lockedId && (
//           <div className="mt-8 space-y-6">
//             <div>
//               <label className="block mb-2 dark:text-white">Name</label>
//               <input
//                 name="name"
//                 value={form.name || ""}
//                 onChange={handleChange}
//                 className="px-4 py-2 bg-gray-100 dark:bg-gray-700 dark:text-white rounded w-full"
//               />
//             </div>

//             <div>
//               <label className="block mb-2 dark:text-white">Phone</label>
//               <input
//                 name="phone"
//                 value={form.phone || ""}
//                 onChange={handleChange}
//                 className="px-4 py-2 bg-gray-100 dark:bg-gray-700 dark:text-white rounded w-full"
//               />
//             </div>

//             {role === "STUDENT" && (
//               <>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                   <div>
//                     <label className="block mb-2 dark:text-white">Year</label>
//                     <select
//                       name="year"
//                       value={form.year || ""}
//                       onChange={handleChange}
//                       className="px-4 py-2 bg-gray-100 dark:bg-gray-700 dark:text-white rounded w-full"
//                     >
//                       <option value="">Select Year</option>
//                       {[1, 2, 3, 4].map((y) => (
//                         <option key={y} value={y}>{y}</option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block mb-2 dark:text-white">Course</label>
//                     <select
//                       name="course"
//                       value={form.course || ""}
//                       onChange={handleChange}
//                       className="px-4 py-2 bg-gray-100 dark:bg-gray-700 dark:text-white rounded w-full"
//                     >
//                       <option value="">Select Course</option>
//                       {["CSE", "CSM", "ECE", "IT"].map((c) => (
//                         <option key={c} value={c}>{c}</option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block mb-2 dark:text-white">Section</label>
//                     <input
//                       name="section"
//                       value={form.section || ""}
//                       onChange={handleChange}
//                       className="px-4 py-2 bg-gray-100 dark:bg-gray-700 dark:text-white rounded w-full"
//                     />
//                   </div>
//                 </div>

//                 <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
//                   <h4 className="font-semibold mb-3 dark:text-white">Parent Contact Numbers</h4>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block mb-2 text-sm dark:text-white">Father's Mobile</label>
//                       <input
//                         name="father_mobile"
//                         value={form.father_mobile || ""}
//                         onChange={handleChange}
//                         placeholder="Father's Mobile Number"
//                         className="px-4 py-2 bg-white dark:bg-gray-700 dark:text-white border rounded w-full"
//                       />
//                     </div>
//                     <div>
//                       <label className="block mb-2 text-sm dark:text-white">Mother's Mobile</label>
//                       <input
//                         name="mother_mobile"
//                         value={form.mother_mobile || ""}
//                         onChange={handleChange}
//                         placeholder="Mother's Mobile Number"
//                         className="px-4 py-2 bg-white dark:bg-gray-700 dark:text-white border rounded w-full"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </>
//             )}

//             {role === "FACULTY" && (
//               <>
//                 <div>
//                   <label className="block mb-2 dark:text-white">Email</label>
//                   <input
//                     name="email"
//                     value={form.email || ""}
//                     onChange={handleChange}
//                     className="px-4 py-2 bg-gray-100 dark:bg-gray-700 dark:text-white rounded w-full"
//                   />
//                 </div>

//                 <div>
//                   <label className="block mb-2 dark:text-white">Courses</label>
//                   <div className="flex flex-wrap gap-4 bg-gray-50 dark:bg-gray-700 p-3 rounded">
//                     {["CSE", "CSM", "ECE", "IT"].map((c) => (
//                       <label key={c} className="flex items-center gap-2 dark:text-white">
//                         <input
//                           type="checkbox"
//                           name="courses"
//                           value={c}
//                           checked={form.courses?.includes(c) || false}
//                           onChange={handleChange}
//                         />
//                         {c}
//                       </label>
//                     ))}
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block mb-2 dark:text-white">Years</label>
//                   <div className="flex gap-4 bg-gray-50 dark:bg-gray-700 p-3 rounded">
//                     {["1", "2", "3", "4"].map((y) => (
//                       <label key={y} className="flex items-center gap-2 dark:text-white">
//                         <input
//                           type="checkbox"
//                           name="years"
//                           value={y}
//                           checked={form.years?.map(String).includes(y) || false}
//                           onChange={handleChange}
//                         />
//                         Year {y}
//                       </label>
//                     ))}
//                   </div>
//                 </div>
//               </>
//             )}

//             <div>
//               <label className="block mb-2 dark:text-white">New Password (leave blank to keep current)</label>
//               <input
//                 type="password"
//                 name="password"
//                 value={form.password || ""}
//                 onChange={handleChange}
//                 placeholder="Enter new password"
//                 className="px-4 py-2 bg-gray-100 dark:bg-gray-700 dark:text-white rounded w-full"
//               />
//             </div>

//             <div className="flex justify-end">
//               <button
//                 onClick={submit}
//                 disabled={!canSubmit}
//                 className="
//                   px-6 py-2
//                   rounded-lg
//                   bg-blue-800 text-white
//                   font-semibold
//                   hover:bg-blue-900
//                   transition
//                   disabled:opacity-50
//                 "
//               >
//                 Update User
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


import { useState, useRef, useEffect } from "react";
import api from "../services/api";
import Alert from "../components/Alert"; // Assuming you have the same Alert component

const EMPTY_FORM = {};

export default function UpdateUser() {
  const [role, setRole] = useState("");
  const [searchId, setSearchId] = useState("");
  const [lockedId, setLockedId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [originalForm, setOriginalForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const alertRef = useRef(null);
  const loggedInRole = localStorage.getItem("role");

  useEffect(() => {
    setSearchId("");
    setLockedId(null);
    setForm(EMPTY_FORM);
    setOriginalForm(EMPTY_FORM);
    setStatus("");
    setSuccess(false);
  }, [role]);

  const scrollAlert = () => {
    setTimeout(() => {
      alertRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  const fetchUrl = (id) => {
    const r = role.toLowerCase();
    return `/${r}/${id}`;
  };

  const submitUrl = () => {
    if (role === "STUDENT") return `/student/admin/update/${lockedId}`;
    return `/${role.toLowerCase()}/update/${lockedId}`;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "id") {
      setSearchId(value);
      return;
    }
    if (type === "checkbox") {
      const list = form[name] || [];
      setForm({
        ...form,
        [name]: checked ? [...list, value] : list.filter((v) => v !== value),
      });
      return;
    }
    setForm({ ...form, [name]: value });
  };

  const loadUser = async () => {
    setStatus("");
    setSuccess(false);
    if (!searchId.trim()) {
      setStatus("Please enter User ID");
      scrollAlert();
      return;
    }
    if (loggedInRole === "ADMIN" && role === "ADMIN") {
      setStatus("Admins cannot update other admins");
      scrollAlert();
      return;
    }

    setLoading(true);
    try {
      const res = await api.get(fetchUrl(searchId));
      const data = res.data.data || res.data;
      const resolvedId = data._id || data.id || searchId;

      setLockedId(resolvedId);
      setSearchId(resolvedId);
      setForm(data);
      setOriginalForm(data);
      setSuccess(true);
      setStatus("User found! You can now edit the details.");
    } catch {
      setSuccess(false);
      setStatus("User not found. Please check the ID and Role.");
    } finally {
      setLoading(false);
      scrollAlert();
    }
  };

  const fieldsChanged = JSON.stringify(form) !== JSON.stringify(originalForm);
  const idMismatch = lockedId && searchId !== lockedId;
  const canSubmit = lockedId && !idMismatch && fieldsChanged && !loading;

  const submit = async () => {
    setStatus("");
    setLoading(true);
    try {
      const payload = { ...form };
      delete payload.id;
      delete payload._id;
      delete payload.password_hash;
      delete payload.face_id;
      delete payload.created_by;

      if (role === "STUDENT" && payload.year) payload.year = parseInt(payload.year, 10);
      if (role === "FACULTY" && Array.isArray(payload.years)) {
        payload.years = payload.years.map((y) => parseInt(y, 10));
      }

      await api.put(submitUrl(), payload);
      setOriginalForm(form);
      setSuccess(true);
      setStatus("User details updated successfully!");
    } catch {
      setSuccess(false);
      setStatus("Update failed. Please try again.");
    } finally {
      setLoading(false);
      scrollAlert();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Status Alert */}
        <div ref={alertRef} className="mb-6">
          {status && (
            <div className={`flex items-center gap-3 px-6 py-4 rounded-2xl border shadow-sm font-semibold justify-center transition-all ${
              success ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-700 border-red-200"
            }`}>
              <span>{success ? "✓" : "⚠️"}</span>
              {status}
            </div>
          )}
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-indigo-100">
          {/* Header */}
          <div className="bg-indigo-700 py-10 px-8 text-white relative">
            <h2 className="text-3xl font-extrabold tracking-tight">Update User Profile</h2>
            <p className="mt-2 text-indigo-100 font-medium">Search for a user and modify their account information.</p>
          </div>

          <div className="p-8">
            {/* Search Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100 mb-8">
              <div className="space-y-1">
                <label className="text-xs font-bold text-indigo-900 uppercase ml-1">Account Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full p-3 rounded-2xl border-slate-200 bg-white focus:ring-4 focus:ring-indigo-100 outline-none transition-all font-semibold text-slate-700"
                >
                  <option value="">Select Role</option>
                  <option value="STUDENT">Student</option>
                  <option value="FACULTY">Faculty</option>
                  <option value="GUARD">Guard</option>
                  {loggedInRole === "SUPER_ADMIN" && <option value="ADMIN">Admin</option>}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-indigo-900 uppercase ml-1">User ID / Unique Key</label>
                <input
                  name="id"
                  value={searchId}
                  onChange={handleChange}
                  placeholder="Enter ID to search"
                  className={`w-full p-3 rounded-2xl border bg-white focus:ring-4 focus:ring-indigo-100 outline-none transition-all ${
                    idMismatch ? "border-red-400" : "border-slate-200"
                  }`}
                />
              </div>

              <button
                onClick={loadUser}
                disabled={!role || loading}
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100 transition-all active:scale-[0.98] disabled:opacity-50"
              >
                {loading ? "Searching..." : "Find User"}
              </button>
            </div>

            {/* Edit Form Section */}
            {lockedId && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-4 mb-2">
                  <div className="h-px bg-slate-200 flex-1"></div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Edit Mode Active</span>
                  <div className="h-px bg-slate-200 flex-1"></div>
                </div>

                {/* Information Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Full Name</label>
                    <input
                      name="name"
                      value={form.name || ""}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:border-indigo-500 focus:bg-white outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase ml-1">Phone Number</label>
                    <input
                      name="phone"
                      value={form.phone || ""}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:border-indigo-500 focus:bg-white outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Role Specifics */}
                {role === "STUDENT" && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-6 rounded-3xl border border-slate-100">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-400 uppercase">Year</label>
                        <select name="year" value={form.year || ""} onChange={handleChange} className="w-full p-2.5 rounded-xl border-slate-200 bg-white">
                          <option value="">Year</option>
                          {[1, 2, 3, 4].map(y => <option key={y} value={y}>{y} Year</option>)}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-400 uppercase">Branch</label>
                        <select name="course" value={form.course || ""} onChange={handleChange} className="w-full p-2.5 rounded-xl border-slate-200 bg-white">
                          <option value="">Course</option>
                          {["CSE", "CSM", "ECE", "IT"].map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-400 uppercase">Section</label>
                        <input name="section" value={form.section || ""} onChange={handleChange} className="w-full p-2.5 rounded-xl border-slate-200 bg-white" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-6">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-indigo-600 uppercase">Father's Contact</label>
                        <input name="father_mobile" value={form.father_mobile || ""} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-indigo-600 uppercase">Mother's Contact</label>
                        <input name="mother_mobile" value={form.mother_mobile || ""} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl" />
                      </div>
                    </div>
                  </div>
                )}

                {role === "FACULTY" && (
                  <div className="space-y-6 animate-in fade-in">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase">Email Address</label>
                      <input name="email" value={form.email || ""} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-slate-50 rounded-3xl border border-slate-200">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-3">Teaching Years</label>
                        <div className="flex flex-wrap gap-3">
                          {["1", "2", "3", "4"].map(y => (
                            <label key={y} className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all cursor-pointer ${form.years?.map(String).includes(y) ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white border-slate-200 text-slate-600'}`}>
                              <input type="checkbox" name="years" value={y} checked={form.years?.map(String).includes(y)} onChange={handleChange} className="hidden" />
                              <span className="text-xs font-bold uppercase">Yr {y}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-3">Departments</label>
                        <div className="flex flex-wrap gap-3">
                          {["CSE", "CSM", "ECE", "IT"].map(c => (
                            <label key={c} className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all cursor-pointer ${form.courses?.includes(c) ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white border-slate-200 text-slate-600'}`}>
                              <input type="checkbox" name="courses" value={c} checked={form.courses?.includes(c)} onChange={handleChange} className="hidden" />
                              <span className="text-xs font-bold uppercase">{c}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Password Change */}
                <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100">
                  <label className="block text-xs font-bold text-amber-800 uppercase mb-2 ml-1">Reset Password</label>
                  <input
                    type="password"
                    name="password"
                    value={form.password || ""}
                    onChange={handleChange}
                    placeholder="Leave blank to keep current password"
                    className="w-full px-4 py-3 bg-white border border-amber-200 rounded-2xl outline-none focus:ring-4 focus:ring-amber-100 transition-all"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-4">
                  <button
                    onClick={submit}
                    disabled={!canSubmit}
                    className={`w-full py-4 rounded-2xl font-bold text-white transition-all transform ${
                      canSubmit 
                        ? "bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-100 active:scale-[0.99]" 
                        : "bg-slate-300 cursor-not-allowed opacity-70"
                    }`}
                  >
                    {loading ? "Saving Changes..." : "Update User Profile"}
                  </button>
                  {!fieldsChanged && lockedId && (
                    <p className="text-center text-xs text-slate-400 mt-3 font-medium">No changes detected in user profile.</p>
                  )}
                </div>
              </div>
            )}

            {!lockedId && !loading && (
              <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-3xl mt-4">
                <p className="text-slate-400 font-medium italic">Please search for a user to begin editing.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}