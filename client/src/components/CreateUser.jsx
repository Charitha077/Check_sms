// import { useState, useEffect, useRef } from "react";
// import api from "../services/api";
// import Alert from "../components/Alert";

// const EMPTY_FORM = {
//   id: "",
//   name: "",
//   phone: "",
//   email: "",
//   password: "",
//   section: "",
//   college: "",
//   year: "",
//   course: "",
//   years: [],
//   courses: [],
//   father_mobile: "",
//   mother_mobile: ""
// };

// export default function CreateUser() {
//   const [role, setRole] = useState("");
//   const [form, setForm] = useState(EMPTY_FORM);
//   const [msg, setMsg] = useState("");
//   const [alertType, setAlertType] = useState("");

//   const alertRef = useRef(null);
//   const loggedInUser = localStorage.getItem("userId");
//   const loggedInRole = localStorage.getItem("role");

//   useEffect(() => {
//     setForm(EMPTY_FORM);
//   }, [role]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     if (name === "name" || name === "section") {
//       setForm((p) => ({ ...p, [name]: value.toUpperCase() }));
//     } else {
//       setForm((p) => ({ ...p, [name]: value }));
//     }
//   };

//   const handleCheckboxChange = (name, val) => {
//     setForm((prev) => {
//       const list = prev[name];
//       return {
//         ...prev,
//         [name]: list.includes(val)
//           ? list.filter((i) => i !== val)
//           : [...list, val]
//       };
//     });
//   };

//   const submit = async () => {
//     setMsg("");

//     try {
//       let payload = {
//         id: form.id,
//         name: form.name,
//         phone: form.phone,
//         password: form.password,
//         college: form.college,
//         created_by: loggedInUser
//       };

//       if (role === "STUDENT") {
//         payload = {
//           ...payload,
//           year: parseInt(form.year),
//           course: form.course,
//           section: form.section,
//           father_mobile: form.father_mobile || null,
//           mother_mobile: form.mother_mobile || null
//         };
//       }

//       if (role === "FACULTY") {
//         payload = {
//           ...payload,
//           email: form.email,
//           years: form.years.map((y) => parseInt(y)),
//           courses: form.courses
//         };
//       }

//       const res = await api.post(`/${role.toLowerCase()}/create`, payload);

//       setAlertType("success");
//       setMsg(res.data.message || `${role} created successfully`);

//       setForm(EMPTY_FORM);
//       setRole("");
//     } catch (err) {
//       setAlertType("error");
//       setMsg(
//         err.response?.data?.detail ||
//         err.response?.data?.message ||
//         "Invalid data"
//       );
//     }

//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <div className="max-w-3xl mx-auto p-4">
//       <div ref={alertRef}>
//         <Alert msg={msg} type={alertType} onClose={() => setMsg("")} />
//       </div>

//       <div className="bg-white rounded-xl shadow-md p-8">
//         <div className="mb-8 bg-gray-500 rounded-lg py-3 text-center text-white">
//           <h2 className="text-lg font-semibold uppercase">
//             {role ? `Create ${role}` : "Select Role"}
//           </h2>
//         </div>

//         <div className="mb-8">
//           <label className="block mb-2 font-bold">Select Role *</label>
//           <div className="flex flex-wrap gap-4">
//             {[
//               "STUDENT",
//               "FACULTY",
//               "GUARD",
//               ...(loggedInRole === "SUPER_ADMIN" ? ["ADMIN"] : [])
//             ].map((r) => (
//               <label
//                 key={r}
//                 className={`px-4 py-2 rounded-lg border cursor-pointer ${
//                   role === r ? "border-blue-600 bg-blue-50" : "bg-gray-50"
//                 }`}
//               >
//                 <input
//                   type="radio"
//                   checked={role === r}
//                   onChange={() => {
//                     setMsg("");
//                     setRole(r);
//                   }}
//                   className="mr-2"
//                 />
//                 {r}
//               </label>
//             ))}
//           </div>
//         </div>

//         {role && (
//           <div className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {["id", "name", "phone", "password"].map((f) => (
//                 <div key={f}>
//                   <label className="text-xs font-bold uppercase">{f}</label>
//                   <input
//                     type={f === "password" ? "password" : "text"}
//                     name={f}
//                     value={form[f]}
//                     onChange={handleChange}
//                     className="w-full p-2 bg-gray-100 rounded"
//                   />
//                 </div>
//               ))}

//               {role === "FACULTY" && (
//                 <div>
//                   <label className="text-xs font-bold uppercase">email</label>
//                   <input
//                     name="email"
//                     value={form.email}
//                     onChange={handleChange}
//                     className="w-full p-2 bg-gray-100 rounded"
//                   />
//                 </div>
//               )}
//             </div>

//             <div>
//               <label className="text-xs font-bold uppercase">College *</label>
//               <div className="flex gap-6">
//                 {["KMIT", "NGIT", "KMEC"].map((c) => (
//                   <label key={c} className="flex gap-2 items-center">
//                     <input
//                       type="radio"
//                       name="college"
//                       value={c}
//                       checked={form.college === c}
//                       onChange={handleChange}
//                     />
//                     {c}
//                   </label>
//                 ))}
//               </div>
//             </div>

//             {role === "FACULTY" && (
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-blue-50 p-4 rounded">
//                 <div>
//                   <label className="font-bold">Years *</label>
//                   {[1, 2, 3, 4].map((y) => (
//                     <label key={y} className="block">
//                       <input
//                         type="checkbox"
//                         checked={form.years.includes(String(y))}
//                         onChange={() =>
//                           handleCheckboxChange("years", String(y))
//                         }
//                       />{" "}
//                       Year {y}
//                     </label>
//                   ))}
//                 </div>

//                 <div>
//                   <label className="font-bold">Courses *</label>
//                   {["CSE", "CSM", "ECE", "IT"].map((c) => (
//                     <label key={c} className="block">
//                       <input
//                         type="checkbox"
//                         checked={form.courses.includes(c)}
//                         onChange={() =>
//                           handleCheckboxChange("courses", c)
//                         }
//                       />{" "}
//                       {c}
//                     </label>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {role === "STUDENT" && (
//               <>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-green-50 p-4 rounded">
//                   <select name="year" value={form.year} onChange={handleChange} className="p-2 rounded border">
//                     <option value="">Year</option>
//                     {[1, 2, 3, 4].map((y) => (
//                       <option key={y}>{y}</option>
//                     ))}
//                   </select>

//                   <select
//                     name="course"
//                     value={form.course}
//                     onChange={handleChange}
//                     className="p-2 rounded border"
//                   >
//                     <option value="">Course</option>
//                     {["CSE", "CSM", "ECE", "IT"].map((c) => (
//                       <option key={c}>{c}</option>
//                     ))}
//                   </select>

//                   <input
//                     name="section"
//                     placeholder="Section"
//                     value={form.section}
//                     onChange={handleChange}
//                     className="p-2 rounded border"
//                   />
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-yellow-50 p-4 rounded">
//                   <div>
//                     <label className="text-xs font-bold uppercase">Father's Mobile</label>
//                     <input
//                       name="father_mobile"
//                       placeholder="Father's Mobile Number"
//                       value={form.father_mobile}
//                       onChange={handleChange}
//                       className="w-full p-2 bg-white rounded border"
//                     />
//                   </div>
//                   <div>
//                     <label className="text-xs font-bold uppercase">Mother's Mobile</label>
//                     <input
//                       name="mother_mobile"
//                       placeholder="Mother's Mobile Number"
//                       value={form.mother_mobile}
//                       onChange={handleChange}
//                       className="w-full p-2 bg-white rounded border"
//                     />
//                   </div>
//                 </div>
//               </>
//             )}

//             <button
//               onClick={submit}
//               className="w-full py-3 bg-blue-800 text-white font-bold rounded"
//             >
//               Register {role}
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


import { useState, useEffect, useRef } from "react";
import api from "../services/api";
import Alert from "../components/Alert";

const EMPTY_FORM = {
  id: "",
  name: "",
  phone: "",
  email: "",
  password: "",
  section: "",
  college: "",
  year: "",
  course: "",
  years: [],
  courses: [],
  father_mobile: "",
  mother_mobile: ""
};

export default function CreateUser() {
  const [role, setRole] = useState("");
  const [form, setForm] = useState(EMPTY_FORM);
  const [msg, setMsg] = useState("");
  const [alertType, setAlertType] = useState("");
  const [loading, setLoading] = useState(false);

  const alertRef = useRef(null);
  const loggedInUser = localStorage.getItem("userId");
  const loggedInRole = localStorage.getItem("role");

  useEffect(() => {
    setForm(EMPTY_FORM);
  }, [role]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "name" || name === "section") {
      setForm((p) => ({ ...p, [name]: value.toUpperCase() }));
    } else {
      setForm((p) => ({ ...p, [name]: value }));
    }
  };

  const handleCheckboxChange = (name, val) => {
    setForm((prev) => {
      const list = prev[name];
      return {
        ...prev,
        [name]: list.includes(val)
          ? list.filter((i) => i !== val)
          : [...list, val]
      };
    });
  };

  const submit = async () => {
    setMsg("");
    setLoading(true);

    try {
      let payload = {
        id: form.id,
        name: form.name,
        phone: form.phone,
        password: form.password,
        college: form.college,
        created_by: loggedInUser
      };

      if (role === "STUDENT") {
        payload = {
          ...payload,
          year: parseInt(form.year),
          course: form.course,
          section: form.section,
          father_mobile: form.father_mobile || null,
          mother_mobile: form.mother_mobile || null
        };
      }

      if (role === "FACULTY") {
        payload = {
          ...payload,
          email: form.email,
          years: form.years.map((y) => parseInt(y)),
          courses: form.courses
        };
      }

      const res = await api.post(`/${role.toLowerCase()}/create`, payload);

      setAlertType("success");
      setMsg(res.data.message || `${role} created successfully`);
      setForm(EMPTY_FORM);
      setRole("");
    } catch (err) {
      setAlertType("error");
      setMsg(
        err.response?.data?.detail ||
        err.response?.data?.message ||
        "An unexpected error occurred"
      );
    } finally {
      setLoading(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const roles = [
    "STUDENT",
    "FACULTY",
    "GUARD",
    ...(loggedInRole === "SUPER_ADMIN" ? ["ADMIN"] : [])
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Alert Section */}
        <div ref={alertRef} className="mb-6">
          <Alert msg={msg} type={alertType} onClose={() => setMsg("")} />
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-indigo-100">
          {/* Header */}
          <div className="bg-indigo-700 py-8 px-8 text-center sm:text-left">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              {role ? `Register New ${role.charAt(0) + role.slice(1).toLowerCase()}` : "User Registration"}
            </h2>
            <p className="mt-2 text-indigo-100 italic">
              Please select a role and fill out the details below.
            </p>
          </div>

          <div className="p-8">
            {/* Role Selection */}
            <div className="mb-10">
              <label className="block text-sm font-bold text-indigo-900 uppercase tracking-wider mb-4">
                Step 1: Select User Role
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {roles.map((r) => (
                  <label
                    key={r}
                    className={`relative flex flex-col items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:shadow-md ${
                      role === r
                        ? "border-indigo-600 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-200"
                        : "border-slate-200 bg-white text-slate-500 hover:border-indigo-300"
                    }`}
                  >
                    <input
                      type="radio"
                      checked={role === r}
                      onChange={() => {
                        setMsg("");
                        setRole(r);
                      }}
                      className="sr-only"
                    />
                    <span className="text-sm font-bold tracking-wide">{r}</span>
                    {role === r && (
                      <div className="absolute top-2 right-2 h-4 w-4 bg-indigo-600 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </label>
                ))}
              </div>
            </div>

            {role ? (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <hr className="border-slate-100" />
                
                {/* Basic Details Section */}
                <div>
                  <h3 className="text-md font-bold text-slate-800 mb-4 flex items-center">
                    {/* <span className="bg-indigo-100 text-indigo-600 p-1.5 rounded-lg mr-2 italic">02</span> */}
                    Basic Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {[
                      { id: "id", label: "User ID", type: "text" },
                      { id: "name", label: "Full Name", type: "text" },
                      { id: "phone", label: "Phone Number", type: "text" },
                      { id: "password", label: "Account Password", type: "password" },
                    ].map((f) => (
                      <div key={f.id}>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1 ml-1">{f.label} *</label>
                        <input
                          type={f.type}
                          name={f.id}
                          placeholder={`Enter ${f.label}`}
                          value={form[f.id]}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400"
                        />
                      </div>
                    ))}

                    {role === "FACULTY" && (
                      <div className="md:col-span-2">
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1 ml-1">Official Email Address </label>
                        <input
                          type="email"
                          name="email"
                          placeholder="faculty@college.edu"
                          value={form.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* College Selection */}
                <div className="bg-indigo-50/50 p-6 rounded-2xl border border-indigo-100">
                  <label className="block text-sm font-bold text-indigo-900 uppercase tracking-wider mb-4">College Affiliation *</label>
                  <div className="flex flex-wrap gap-6">
                    {["KMIT", "NGIT", "KMEC"].map((c) => (
                      <label key={c} className="flex items-center group cursor-pointer">
                        <div className="relative flex items-center">
                          <input
                            type="radio"
                            name="college"
                            value={c}
                            checked={form.college === c}
                            onChange={handleChange}
                            className="w-5 h-5 text-indigo-600 border-slate-300 focus:ring-indigo-500"
                          />
                        </div>
                        <span className="ml-2 font-medium text-slate-700 group-hover:text-indigo-600 transition-colors">{c}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Faculty Specific Fields */}
                {role === "FACULTY" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                    <div>
                      <label className="block text-sm font-bold text-slate-800 mb-3">Teaching Years</label>
                      <div className="space-y-2">
                        {[1, 2, 3, 4].map((y) => (
                          <label key={y} className="flex items-center p-2 rounded-lg hover:bg-white transition-colors cursor-pointer">
                            <input
                              type="checkbox"
                              checked={form.years.includes(String(y))}
                              onChange={() => handleCheckboxChange("years", String(y))}
                              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                            />
                            <span className="ml-3 text-sm text-slate-600 font-medium">Year {y}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-800 mb-3">Departments</label>
                      <div className="space-y-2">
                        {["CSE", "CSM", "CSD", "IT"].map((c) => (
                          <label key={c} className="flex items-center p-2 rounded-lg hover:bg-white transition-colors cursor-pointer">
                            <input
                              type="checkbox"
                              checked={form.courses.includes(c)}
                              onChange={() => handleCheckboxChange("courses", c)}
                              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                            />
                            <span className="ml-3 text-sm text-slate-600 font-medium">{c}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Student Specific Fields */}
                {role === "STUDENT" && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Academic Year</label>
                        <select name="year" value={form.year} onChange={handleChange} className="w-full p-3 rounded-xl border-slate-200 bg-white focus:ring-2 focus:ring-indigo-500 outline-none">
                          <option value="">Choose Year</option>
                          {[1, 2, 3, 4].map((y) => <option key={y} value={y}>Year {y}</option>)}
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Course Branch</label>
                        <select name="course" value={form.course} onChange={handleChange} className="w-full p-3 rounded-xl border-slate-200 bg-white focus:ring-2 focus:ring-indigo-500 outline-none">
                          <option value="">Choose Course</option>
                          {["CSE", "CSM", "ECE", "IT"].map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Section</label>
                        <input
                          name="section"
                          placeholder="e.g. A, B, C"
                          value={form.section}
                          onChange={handleChange}
                          className="w-full p-3 rounded-xl border-slate-200 bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 pt-6">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-indigo-600 uppercase tracking-wider ml-1">Father's Contact</label>
                        <input
                          name="father_mobile"
                          placeholder="Mobile Number"
                          value={form.father_mobile}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all"
                        />
                      </div>
                     <div className="space-y-1">
                        <label className="text-xs font-bold text-indigo-600 uppercase tracking-wider ml-1">Mother's Contact</label>
                        <input
                          name="mother_mobile"
                          placeholder="Mobile Number"
                          value={form.mother_mobile}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  onClick={submit}
                  disabled={loading}
                  className={`w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-xl shadow-lg hover:shadow-indigo-200 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </>
                  ) : (
                    `Complete ${role} Registration`
                  )}
                </button>
              </div>
            ) : (
              /* Empty State */
              <div className="py-20 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-100 rounded-full mb-4">
                  <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <p className="text-slate-500 font-medium">Waiting for role selection...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}