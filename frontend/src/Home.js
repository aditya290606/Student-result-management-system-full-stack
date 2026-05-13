import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  const [roll, setRoll] = useState("");
  const [semester, setSemester] = useState("");
  const [data, setData] = useState([]);
  const [gpa, setGpa] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Student Results";
  }, []);

  const fetchResult = async () => {
    if (!roll) {
      setError("Please enter a roll number");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await axios.get(
        `http://localhost:5000/api/results/public/${roll}${semester ? `?semester=${semester}` : ""}`
      );

      setData(res.data);

      if (res.data.length > 0) {
        const total = res.data.reduce((a, b) => a + Number(b.marks), 0);
        setGpa((total / (res.data.length * 10)).toFixed(2));
      } else {
        setGpa(null);
        setError("No results found for this criteria.");
      }
    } catch (err) {
      setError("Failed to fetch results.");
    } finally {
      setLoading(false);
    }
  };

  const getBadgeColor = (grade) => {
    switch (grade) {
      case "A+": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "A": return "bg-blue-100 text-blue-800 border-blue-200";
      case "B": return "bg-amber-100 text-amber-800 border-amber-200";
      case "C": return "bg-orange-100 text-orange-800 border-orange-200";
      case "F": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-slate-100 text-slate-800 border-slate-200";
    }
  };

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden text-slate-900 bg-transparent">
      <div className="absolute top-4 left-4 md:top-8 md:left-8 z-50">
        <img src="/logo.png" alt="SRM AP Logo" className="h-12 md:h-16 w-auto object-contain bg-white/90 p-2 rounded-xl backdrop-blur-sm shadow-sm border border-slate-200" />
      </div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="flex justify-between items-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-slate-900 flex items-center gap-4"
          >
            Student Results
          </motion.h1>
          <div className="flex items-center gap-2">
            <Link
              to="/student-login"
              className="text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center gap-2 px-4 py-2 rounded-lg shadow-sm"
            >
              Student Login
            </Link>
            <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm hover:bg-slate-50">
              Admin Login
            </Link>
          </div>
        </div>


        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="pro-card p-6 md:p-8 rounded-3xl mb-8 flex flex-col md:flex-row gap-4 items-center"
        >
          <input
            placeholder="Roll Number (e.g. SS241101102)"
            className="pro-input w-full px-5 py-4 rounded-xl flex-1"
            value={roll}
            onChange={(e) => setRoll(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchResult()}
          />
          <input
            placeholder="Semester (Optional)"
            className="pro-input w-full md:w-48 px-5 py-4 rounded-xl"
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchResult()}
          />
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={fetchResult}
            disabled={loading}
            className="w-full md:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-sm disabled:opacity-50 flex items-center justify-center min-w-[140px]"
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : "Search"}
          </motion.button>
        </motion.div>

        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-700 text-center mb-8 bg-red-50 py-3 rounded-xl border border-red-200 font-medium">
            {error}
          </motion.div>
        )}

        <AnimatePresence>
          {gpa && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="pro-card rounded-3xl p-8 mb-8 text-center relative overflow-hidden border-blue-100 bg-blue-50/30"
            >
              <div className="relative z-10">
                <p className="text-slate-600 font-semibold uppercase tracking-widest text-sm mb-2">Overall GPA</p>
                <h2 className="text-6xl md:text-7xl font-black text-blue-700 drop-shadow-sm">
                  {gpa}
                </h2>
              </div>
            </motion.div>
          )}

          {data.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="pro-card rounded-3xl overflow-hidden"
            >
              <div className="p-6 md:p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-end justify-between gap-4 bg-white">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-1">Subject Results</h3>
                  <p className="text-slate-600 font-medium">{data[0].name} <span className="text-slate-400">({data[0].rollNumber})</span></p>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="py-4 px-6 md:px-8 text-sm font-semibold text-slate-600 uppercase tracking-wider">Subject</th>
                      <th className="py-4 px-6 md:px-8 text-sm font-semibold text-slate-600 uppercase tracking-wider">Semester</th>
                      <th className="py-4 px-6 md:px-8 text-sm font-semibold text-slate-600 uppercase tracking-wider">Marks</th>
                      <th className="py-4 px-6 md:px-8 text-sm font-semibold text-slate-600 uppercase tracking-wider">Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {data.map((d, i) => (
                      <motion.tr 
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="hover:bg-slate-50 transition-colors"
                      >
                        <td className="py-4 px-6 md:px-8 font-semibold text-slate-800">{d.subject}</td>
                        <td className="py-4 px-6 md:px-8 text-slate-600">Sem {d.semester}</td>
                        <td className="py-4 px-6 md:px-8">
                          <span className="font-bold text-blue-600">{d.marks}</span>
                          <span className="text-slate-400 text-sm ml-1">/100</span>
                        </td>
                        <td className="py-4 px-6 md:px-8">
                          <span className={`px-3 py-1 text-xs font-bold uppercase rounded-full border ${getBadgeColor(d.grade)}`}>
                            {d.grade}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
