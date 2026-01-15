"use client";
import React, { useState, useEffect } from "react";
import {
  LogOut,
  Info,
  AlertTriangle,
  CheckCircle,
  Search,
  Send,
  BarChart,
  X,
  UserCog,
  ChevronLeft,
  ChevronRight,
  CheckSquare,
  Square
} from "lucide-react";

// ============================================================================
// STYLES & FONTS
// ============================================================================

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
    
    body {
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    }
    
    h1, h2, h3, .font-heading {
      font-family: 'Manrope', sans-serif;
    }

    /* Custom Scrollbar for tables */
    ::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    ::-webkit-scrollbar-track {
      background: #f1f1f1; 
    }
    ::-webkit-scrollbar-thumb {
      background: #c1c1c1; 
      border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #a8a8a8; 
    }
    
    /* Animation for Fade In */
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in {
      animation: fadeIn 0.3s ease-out forwards;
    }
    
    /* Progress Bar Animation */
    @keyframes progressFill {
      from { width: 0; }
    }
    .progress-bar-fill {
      animation: progressFill 1s ease-out forwards;
    }
  `}</style>
);

// ============================================================================
// MOCK DATA & TYPES
// ============================================================================

type Application = {
  id: string;
  name: string;
  p1: string;
  p2: string;
  p3: string;
  p4: string;
  submitted: string;
  time: string;
  status: string;
  guardian: string;
  address: string;
  dob: string;
};

const APPLICATION_DATA: Application[] = [
  { id: "LCG-2026-0001", name: "Sarah Murphy", p1: "Crescent", p2: "Laurel Hill", p3: "Castletroy", p4: "-", submitted: "Jan 5, 2026", time: "10:23 AM", status: "Pending Distribution", guardian: "Mary Murphy", address: "123 O'Connell St, Limerick", dob: "12/05/2012" },
  { id: "LCG-2026-0002", name: "John O'Brien", p1: "Laurel Hill", p2: "Crescent", p3: "Ardscoil Rís", p4: "Villiers", submitted: "Jan 6, 2026", time: "02:15 PM", status: "Pending Distribution", guardian: "Patrick O'Brien", address: "45 Henry St, Limerick", dob: "23/08/2012" },
  { id: "LCG-2026-0003", name: "Emma Kelly", p1: "Castletroy", p2: "Crescent", p3: "Laurel Hill", p4: "-", submitted: "Jan 7, 2026", time: "09:47 AM", status: "Pending Distribution", guardian: "Anne Kelly", address: "12 Castletroy View, Limerick", dob: "15/02/2013" },
  { id: "LCG-2026-0004", name: "Michael Ryan", p1: "Crescent", p2: "Villiers", p3: "-", p4: "-", submitted: "Jan 7, 2026", time: "11:30 AM", status: "Pending Distribution", guardian: "Sean Ryan", address: "89 Dooradoyle Rd, Limerick", dob: "30/11/2012" },
  { id: "LCG-2026-0005", name: "Aoife Walsh", p1: "Laurel Hill", p2: "Crescent", p3: "Castletroy", p4: "-", submitted: "Jan 8, 2026", time: "08:15 AM", status: "Pending Distribution", guardian: "Siobhan Walsh", address: "22 Ennis Rd, Limerick", dob: "05/04/2013" },
  { id: "LCG-2026-0006", name: "Daniel Connor", p1: "Ardscoil Rís", p2: "Crescent", p3: "Villiers", p4: "-", submitted: "Jan 8, 2026", time: "09:00 AM", status: "Pending Distribution", guardian: "James Connor", address: "55 North Circular Rd, Limerick", dob: "19/09/2012" },
  { id: "LCG-2026-0007", name: "Liam Byrne", p1: "Villiers", p2: "Crescent", p3: "-", p4: "-", submitted: "Jan 8, 2026", time: "10:30 AM", status: "Pending Distribution", guardian: "Sarah Byrne", address: "7 Shelbourne Rd, Limerick", dob: "11/01/2013" },
  { id: "LCG-2026-0008", name: "Grace O'Sullivan", p1: "Crescent", p2: "Laurel Hill", p3: "Castletroy", p4: "Ardscoil Rís", submitted: "Jan 9, 2026", time: "11:15 AM", status: "Pending Distribution", guardian: "Tom O'Sullivan", address: "33 Corbally Rd, Limerick", dob: "22/06/2012" },
  { id: "LCG-2026-0009", name: "Conor McCarthy", p1: "Castletroy", p2: "Villiers", p3: "-", p4: "-", submitted: "Jan 9, 2026", time: "01:45 PM", status: "Pending Distribution", guardian: "Lisa McCarthy", address: "99 Monaleen Rd, Limerick", dob: "14/03/2013" },
  { id: "LCG-2026-0010", name: "Niamh Doyle", p1: "Laurel Hill", p2: "Crescent", p3: "Ardscoil Rís", p4: "-", submitted: "Jan 9, 2026", time: "03:00 PM", status: "Pending Distribution", guardian: "Kevin Doyle", address: "44 Raheen Gardens, Limerick", dob: "08/07/2012" },
  { id: "LCG-2026-0011", name: "Patrick Gallagher", p1: "Ardscoil Rís", p2: "Crescent", p3: "-", p4: "-", submitted: "Jan 10, 2026", time: "09:30 AM", status: "Pending Distribution", guardian: "Michelle Gallagher", address: "12 Caherdavin Heights, Limerick", dob: "29/10/2012" },
  { id: "LCG-2026-0012", name: "Roisin Flynn", p1: "Villiers", p2: "Laurel Hill", p3: "Crescent", p4: "Castletroy", submitted: "Jan 10, 2026", time: "10:45 AM", status: "Pending Distribution", guardian: "David Flynn", address: "66 Mayorstone Park, Limerick", dob: "17/12/2012" },
];

const SCHOOL_DISTRIBUTION = [
  { name: "Crescent College Comprehensive", count: 156, places: 120 },
  { name: "Laurel Hill Secondary School", count: 198, places: 150 },
  { name: "Castletroy College", count: 187, places: 140 },
  { name: "Ardscoil Rís", count: 154, places: 110 },
  { name: "Villiers School", count: 161, places: 130 },
];

const SCHOOL_PROGRESS = [
  { name: "Crescent College", received: 156, reviewed: 89, reviewedPct: 57, status: "Processing" },
  { name: "Laurel Hill", received: 198, reviewed: 134, reviewedPct: 68, status: "Processing" },
  { name: "Castletroy College", received: 187, reviewed: 45, reviewedPct: 24, status: "Processing" },
  { name: "Ardscoil Rís", received: 154, reviewed: 12, reviewedPct: 8, status: "Started" },
  { name: "Villiers School", received: 161, reviewed: 98, reviewedPct: 61, status: "Processing" },
];

const ADMIN_USERS = [
  { id: 1, name: "Dr. Anne Murphy", role: "Group Admin", school: "Group Level", status: "Active", email: "anne.murphy@uniqueschools.ie" },
  { id: 2, name: "John Smith", role: "School Admin", school: "Crescent College", status: "Active", email: "j.smith@crescent.ie" },
  { id: 3, name: "Sarah Jones", role: "School Admin", school: "Laurel Hill", status: "Active", email: "s.jones@laurelhill.ie" },
  { id: 4, name: "Michael Brown", role: "School Admin", school: "Castletroy", status: "Inactive", email: "m.brown@castletroy.ie" },
];

// ============================================================================
// COMPONENTS
// ============================================================================

// Toast Notification System
const ToastContext = React.createContext<{ showToast: (msg: string, type: 'success' | 'error' | 'info') => void } | null>(null);

const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<{ id: number, msg: string, type: 'success' | 'error' | 'info' }[]>([]);

  const showToast = (msg: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-2">
        {toasts.map(t => (
          <div key={t.id} className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg text-white text-sm font-medium animate-fade-in ${
            t.type === 'success' ? 'bg-[#24A148]' : t.type === 'error' ? 'bg-[#DA1E28]' : 'bg-[#0F62FE]'
          }`}>
             {t.type === 'success' ? <CheckCircle size={16} /> : t.type === 'error' ? <AlertTriangle size={16} /> : <Info size={16} />}
             {t.msg}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

const useToast = () => {
  const context = React.useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
};

function Header({ onNavigate }: { onNavigate: (screen: number) => void }) {
  return (
    <header className="bg-white border-b border-[#E0E0E0] px-8 py-6 flex flex-col md:flex-row justify-between items-center shadow-[0_1px_2px_rgba(0,0,0,0.05)] gap-4 md:gap-0 sticky top-0 z-30">
      <div className="flex flex-col leading-none cursor-pointer" onClick={() => onNavigate(1)}>
         <span className="text-[42px] font-black tracking-tighter text-black" style={{ lineHeight: "0.8" }}>US</span>
         <span className="text-[11px] font-bold tracking-wide text-black mt-1">UniqueSchools</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 bg-[#F4F4F4] px-4 py-2 rounded-lg">
          <div className="w-10 h-10 bg-[#fbbf24] text-black rounded-full flex items-center justify-center font-bold text-base">
            DA
          </div>
          <div>
            <div className="text-[#161616] text-sm font-semibold">Dr. Anne Murphy</div>
            <div className="text-[#525252] text-xs">Group Administrator</div>
          </div>
        </div>
        <button 
           onClick={() => onNavigate(4)}
           className="p-2.5 bg-white border border-[#E0E0E0] hover:bg-[#F4F4F4] text-[#161616] rounded-md transition-colors"
           title="User Management"
        >
          <UserCog size={20} />
        </button>
        <button 
          className="px-5 py-2.5 bg-[#DA1E28] hover:bg-[#BA1B23] text-white font-semibold rounded-md transition-colors flex items-center gap-2"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </header>
  );
}

function StatCard({ label, value, subtext, borderColor, valueColor = "#161616" }: { label: string, value: string, subtext: string, borderColor: string, valueColor?: string }) {
  return (
    <div className="bg-white p-6 rounded-xl border-l-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)]" style={{ borderColor: borderColor }}>
      <div className="text-[#525252] text-sm font-semibold mb-2">{label}</div>
      <div className="text-4xl font-bold font-heading mb-1" style={{ color: valueColor }}>{value}</div>
      <div className="text-xs text-[#525252]">{subtext}</div>
    </div>
  );
}

// SCREEN 1: MASTER DATABASE
function MasterDatabaseScreen({ onNavigate }: { onNavigate: (screen: number) => void }) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);

  // Pagination Logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = APPLICATION_DATA.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(APPLICATION_DATA.length / itemsPerPage);

  const nextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  return (
    <div className="animate-fade-in">
      <div className="mb-6 mt-6">
        <h2 className="text-[#161616] text-3xl font-bold font-heading mb-2">Master Database</h2>
        <p className="text-[#525252] text-base">Central repository of all applications for Limerick City Group</p>
      </div>

      <div className="flex gap-4 p-4 rounded-lg mb-6 bg-blue-50 border-l-4 border-blue-500">
        <Info className="text-blue-500 shrink-0" size={24} />
        <div className="text-[#161616] text-sm leading-relaxed">
          <strong>Group Administrator Access:</strong> You have full access to all applications across the group. Use this view to monitor submissions and distribute preferences to individual schools.
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-lg mb-6 flex flex-wrap items-center justify-between gap-4 border border-[#E0E0E0] shadow-sm">
        <div className="flex flex-wrap gap-2">
          <select className="px-4 py-2.5 bg-white border-2 border-[#E0E0E0] rounded-md text-sm font-semibold text-[#161616] cursor-pointer hover:border-[#fbbf24] focus:outline-none focus:border-[#fbbf24] focus:ring-1 focus:ring-orange-200 transition-colors">
            <option>All Applications (2,347)</option>
            <option>1st Preference (856)</option>
            <option>2nd Preference (654)</option>
          </select>
          <select className="px-4 py-2.5 bg-white border-2 border-[#E0E0E0] rounded-md text-sm font-semibold text-[#161616] cursor-pointer hover:border-[#fbbf24] focus:outline-none focus:border-[#fbbf24] focus:ring-1 focus:ring-orange-200 transition-colors">
            <option>All Schools</option>
            <option>Crescent College (342 apps)</option>
            <option>Laurel Hill (468 apps)</option>
          </select>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search by name or ID..." 
              className="pl-10 pr-4 py-2.5 border-2 border-[#E0E0E0] rounded-md text-sm w-64 focus:outline-none focus:border-[#fbbf24] focus:ring-1 focus:ring-orange-200 transition-colors"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8D8D8D]" size={16} />
          </div>
        </div>
        <div className="flex gap-2">
          <button className="px-6 py-3 bg-white border-2 border-[#E0E0E0] hover:bg-[#F4F4F4] text-[#161616] font-semibold rounded-md text-sm flex items-center gap-2 transition-colors">
            <BarChart size={16} /> Export Data
          </button>
          <button 
            onClick={() => onNavigate(2)}
            className="px-6 py-3 bg-[#fbbf24] hover:bg-amber-400 text-black font-bold rounded-md text-sm shadow-md transition-all flex items-center gap-2"
          >
            <Send size={16} /> Distribute Applications
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.08)] overflow-hidden border border-[#E0E0E0] mb-8">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse" aria-label="Applications List">
            <thead>
              <tr className="bg-[#F4F4F4] border-b border-[#E0E0E0]">
                <th className="p-4 text-left"><input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#fbbf24] focus:ring-[#fbbf24]" /></th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase tracking-wider">Application ID</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase tracking-wider">Child Name</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase tracking-wider">1st Preference</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase tracking-wider">2nd Preference</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase tracking-wider">3rd Preference</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase tracking-wider">4th Preference</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase tracking-wider">Submitted</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase tracking-wider">Status</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((row, idx) => (
                <tr key={idx} className="border-b border-[#E0E0E0] hover:bg-gray-50 transition-colors">
                  <td className="p-4"><input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#fbbf24] focus:ring-[#fbbf24]" /></td>
                  <td className="p-4 text-sm font-bold text-[#161616]">#{row.id}</td>
                  <td className="p-4 text-sm text-[#161616]">{row.name}</td>
                  <td className="p-4"><span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600">{row.p1}</span></td>
                  <td className="p-4"><span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#F4F4F4] text-[#525252]">{row.p2}</span></td>
                  <td className="p-4"><span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#F4F4F4] text-[#525252]">{row.p3}</span></td>
                  <td className="p-4"><span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#F4F4F4] text-[#525252]">{row.p4}</span></td>
                  <td className="p-4 text-sm text-[#161616]">{row.submitted}<br/><span className="text-xs text-[#525252]">{row.time}</span></td>
                  <td className="p-4"><span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700">Pending Distribution</span></td>
                  <td className="p-4">
                    <button 
                      onClick={() => setSelectedApp(row)}
                      className="px-4 py-2 bg-white border border-[#E0E0E0] rounded hover:bg-[#F4F4F4] text-xs font-semibold text-[#161616] transition-colors"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Controls */}
        <div className="p-4 border-t border-[#E0E0E0] flex flex-col md:flex-row justify-between items-center gap-4 bg-white">
          <div className="text-sm text-[#525252]">Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, APPLICATION_DATA.length)} of {APPLICATION_DATA.length} applications</div>
          <div className="flex gap-2">
            <button 
              onClick={prevPage} 
              disabled={currentPage === 1}
              className="px-4 py-2 border border-[#E0E0E0] rounded hover:bg-[#F4F4F4] text-sm font-semibold text-[#161616] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
            >
              <ChevronLeft size={16} /> Previous
            </button>
            
            {Array.from({ length: totalPages }).map((_, i) => (
               <button 
                 key={i} 
                 onClick={() => setCurrentPage(i + 1)}
                 className={`px-4 py-2 rounded text-sm font-bold ${currentPage === i + 1 ? 'bg-[#fbbf24] text-black' : 'border border-[#E0E0E0] text-[#161616] hover:bg-[#F4F4F4]'}`}
               >
                 {i + 1}
               </button>
            ))}

            <button 
              onClick={nextPage} 
              disabled={currentPage === totalPages}
              className="px-4 py-2 border border-[#E0E0E0] rounded hover:bg-[#F4F4F4] text-sm font-semibold text-[#161616] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <ApplicationDetailModal 
        isOpen={!!selectedApp} 
        onClose={() => setSelectedApp(null)} 
        app={selectedApp} 
      />
    </div>
  );
}

// SCREEN 2: DISTRIBUTION
function DistributionScreen({ onNavigate, onDistribute, currentRound }: { onNavigate: (screen: number) => void, onDistribute: () => void, currentRound: number }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="animate-fade-in">
      <div className="mb-6 mt-6">
        <h2 className="text-[#161616] text-3xl font-bold font-heading mb-2">Distribute Applications to Schools</h2>
        <p className="text-[#525252] text-base">Push applications to individual schools based on preference ranking</p>
      </div>

      <div className="flex gap-4 p-4 rounded-lg mb-8 bg-amber-50 border-l-4 border-amber-400">
        <AlertTriangle className="text-amber-500 shrink-0" size={24} />
        <div className="text-[#161616] text-sm leading-relaxed">
          <strong>Important:</strong> Distribution will push applications to individual school databases. Schools will receive read-only access to their assigned applications. You maintain the master copy.
        </div>
      </div>

      {/* Strategy Section (Logic Control) */}
      <div className="bg-white p-6 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.08)] mb-8 border border-[#E0E0E0]">
        <h3 className="text-xl font-bold font-heading mb-4 text-[#161616]">Distribution Strategy</h3>
        <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2 text-[#161616]">Select Preference Round to Distribute</label>
            <select className="w-full p-3 border-2 border-[#E0E0E0] rounded-md text-sm bg-white focus:outline-none focus:border-blue-500">
              <option value="1" disabled={currentRound > 1}>1st Preference Applications {currentRound > 1 ? "(Completed)" : "(856 total)"}</option>
              <option value="2" disabled={currentRound < 2}>2nd Preference Applications {currentRound < 2 ? "(Locked - Complete Round 1 first)" : "(654 total)"}</option>
              <option value="3" disabled={currentRound < 3}>3rd Preference Applications {currentRound < 3 ? "(Locked - Complete Round 2 first)" : "(422 total)"}</option>
            </select>
          </div>
          <div className="flex gap-3 text-sm text-[#161616]">
            <Info className="text-blue-500 shrink-0" size={18} />
            <div>
              <strong>Sequential Processing:</strong> Applications must be distributed in preference order. Subsequent preferences are unlocked only after the previous round is fully processed.
            </div>
          </div>
        </div>
      </div>

      {/* Breakdown Table */}
      <div className="bg-white p-6 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.08)] mb-8 border border-[#E0E0E0]">
        <h3 className="text-xl font-bold font-heading mb-6 text-[#161616]">1st Preference Distribution Breakdown</h3>
        <div className="overflow-x-auto rounded-lg border border-[#E0E0E0] mb-6">
          <table className="w-full">
            <thead className="bg-[#F4F4F4]">
              <tr>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase">School Name</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase">1st Preference Count</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase">Available Places</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase">Status</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase">Last Distribution</th>
              </tr>
            </thead>
            <tbody>
              {SCHOOL_DISTRIBUTION.map((school, idx) => (
                <tr key={idx} className="border-b border-[#E0E0E0] last:border-0">
                  <td className="p-4 text-sm font-bold text-[#161616]">{school.name}</td>
                  <td className="p-4"><div className="text-2xl font-bold text-blue-600 font-heading">{school.count}</div></td>
                  <td className="p-4 text-sm text-[#161616]">{school.places}</td>
                  <td className="p-4"><span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700">Not Distributed</span></td>
                  <td className="p-4 text-sm text-[#525252]">-</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-[#F4F4F4] p-6 rounded-lg flex justify-between items-center flex-wrap gap-4">
          <div>
            <div className="text-sm text-[#525252] mb-1">Total to Distribute</div>
            <div className="text-4xl font-bold text-blue-600 font-heading">856</div>
            <div className="text-xs text-[#525252]">1st preference applications</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-[#525252] mb-1">Total Available Places</div>
            <div className="text-4xl font-bold text-green-600 font-heading">650</div>
            <div className="text-xs text-[#525252]">Across all 5 schools</div>
          </div>
        </div>
      </div>

      {/* Confirm Action */}
      <div className="bg-white p-6 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.08)] mb-8 border border-[#E0E0E0]">
        <h3 className="text-xl font-bold font-heading mb-4 text-[#161616]">Confirm Distribution</h3>
        <div className="bg-amber-50 p-6 rounded-lg border-l-4 border-amber-400">
          <p className="mb-4 text-sm text-[#161616]">Please initiate the distribution process below. A final checklist will appear.</p>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full py-4 text-base font-bold text-black rounded-md transition-all flex justify-center items-center gap-2 bg-[#fbbf24] hover:bg-amber-400 shadow-md cursor-pointer"
          >
            <Send size={18} /> Initiate Distribution Process
          </button>
        </div>
      </div>

      <div className="flex justify-start pt-4 border-t border-[#E0E0E0]">
        <button 
          onClick={() => onNavigate(1)}
          className="px-6 py-3 bg-white border-2 border-[#E0E0E0] hover:bg-[#F4F4F4] text-[#161616] font-semibold rounded-md text-sm transition-colors"
        >
          Back to Master Database
        </button>
      </div>

      <ConfirmDistributionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={onDistribute}
      />
    </div>
  );
}

// SCREEN 3: TRACKING (With Visual Charts)
function TrackingScreen({ onNavigate }: { onNavigate: (screen: number) => void }) {
  return (
    <div className="animate-fade-in">
      <div className="mb-6 mt-6">
        <h2 className="text-[#161616] text-3xl font-bold font-heading mb-2">Distribution Status & School Progress</h2>
        <p className="text-[#525252] text-base">Track how schools are processing their applications</p>
      </div>

      <div className="flex gap-4 p-4 rounded-lg mb-8 bg-green-50 border-l-4 border-green-500 animate-fade-in">
        <CheckCircle className="text-green-500 shrink-0" size={24} />
        <div className="text-[#161616] text-sm leading-relaxed">
          <strong>1st Preferences Distributed!</strong> 856 applications have been successfully distributed to schools on January 9, 2026 at 3:45 PM.
        </div>
      </div>

      {/* Progress Table with Visual Bars */}
      <div className="bg-white p-6 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.08)] mb-8 border border-[#E0E0E0]">
        <h3 className="text-xl font-bold font-heading mb-6 text-[#161616]">School Processing Status</h3>
        <div className="overflow-x-auto rounded-lg border border-[#E0E0E0]">
          <table className="w-full">
            <thead className="bg-[#F4F4F4]">
              <tr>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase w-1/4">School Name</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase">Apps Received</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase w-1/3">Progress (Reviewed)</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase">Offers Sent</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {SCHOOL_PROGRESS.map((school, idx) => (
                <tr key={idx} className="border-b border-[#E0E0E0] last:border-0">
                  <td className="p-4 text-sm font-bold text-[#161616]">{school.name}</td>
                  <td className="p-4 text-sm text-[#161616]">{school.received}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                          <div 
                            className="bg-blue-600 h-2.5 rounded-full progress-bar-fill" 
                            style={{ width: `${school.reviewedPct}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-bold text-gray-700 min-w-[3ch]">{school.reviewedPct}%</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{school.reviewed} / {school.received} reviewed</div>
                  </td>
                  <td className="p-4 text-sm text-[#161616]">0</td>
                  <td className="p-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      school.status === 'Processing' 
                        ? 'bg-blue-50 text-blue-600' 
                        : 'bg-amber-50 text-amber-700'
                    }`}>
                      {school.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Next Steps */}
      <div className="bg-white p-6 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.08)] mb-8 border border-[#E0E0E0]">
        <h3 className="text-xl font-bold font-heading mb-4 text-[#161616]">Next Steps</h3>
        <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
          <div className="mb-4">
            <strong className="text-base text-[#161616]">Waiting for:</strong>
            <ul className="mt-2 pl-5 list-disc text-sm text-[#161616] space-y-1">
              <li>All schools to complete their 1st preference processing</li>
              <li>Schools to send offers to selected students</li>
              <li>Students to respond to offers (accept/decline)</li>
            </ul>
          </div>
          <div className="flex gap-3 text-sm text-[#161616] bg-blue-100 p-3 rounded">
            <Info className="text-blue-600 shrink-0" size={18} />
            <div>
              <strong>2nd Preference Distribution:</strong> Once all schools have completed their 1st preference round and offers have been sent, you'll be able to distribute 2nd preferences. This ensures students who didn't receive 1st preference offers can be considered for their alternate choices.
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-4 pt-4 border-t border-[#E0E0E0]">
        <button 
          onClick={() => onNavigate(1)}
          className="px-6 py-3 bg-white border-2 border-[#E0E0E0] hover:bg-[#F4F4F4] text-[#161616] font-semibold rounded-md text-sm transition-colors"
        >
          Back to Master Database
        </button>
        <button 
          disabled
          className="px-6 py-3 bg-[#E0E0E0] text-[#8D8D8D] font-semibold rounded-md text-sm cursor-not-allowed"
        >
          Distribute 2nd Preferences (Locked)
        </button>
      </div>
    </div>
  );
}

// SCREEN 4: USER MANAGEMENT
function UserManagementScreen({ onNavigate }: { onNavigate: (screen: number) => void }) {
  const [users, setUsers] = useState(ADMIN_USERS);
  const { showToast } = useToast();

  const toggleStatus = (id: number) => {
    setUsers(users.map(u => {
      if (u.id === id) {
        const newStatus = u.status === "Active" ? "Inactive" : "Active";
        showToast(`User ${u.name} marked as ${newStatus}`, 'success');
        return { ...u, status: newStatus };
      }
      return u;
    }));
  };

  return (
     <div className="animate-fade-in">
      <div className="mb-6 mt-6 flex justify-between items-center">
        <div>
           <h2 className="text-[#161616] text-3xl font-bold font-heading mb-2">User Management</h2>
           <p className="text-[#525252] text-base">Manage group and school level administrators</p>
        </div>
        <button 
           className="px-6 py-3 bg-[#fbbf24] hover:bg-amber-400 text-black font-bold rounded-md text-sm shadow-md transition-all"
           onClick={() => showToast("Add User Feature Coming Soon", "info")}
        >
           + Add New Admin
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.08)] overflow-hidden border border-[#E0E0E0] mb-8">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse" aria-label="Admin Users List">
            <thead>
              <tr className="bg-[#F4F4F4] border-b border-[#E0E0E0]">
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase tracking-wider">Name</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase tracking-wider">Email</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase tracking-wider">Role</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase tracking-wider">School</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase tracking-wider">Status</th>
                <th className="p-4 text-left text-xs font-bold text-[#525252] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, idx) => (
                <tr key={idx} className="border-b border-[#E0E0E0] hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-sm font-bold text-[#161616]">{user.name}</td>
                  <td className="p-4 text-sm text-[#161616]">{user.email}</td>
                  <td className="p-4 text-sm text-[#161616]">{user.role}</td>
                  <td className="p-4 text-sm text-[#161616]">{user.school}</td>
                  <td className="p-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="p-4 flex gap-2">
                    <button 
                      onClick={() => showToast("Reset Password Email Sent", "success")}
                      className="px-3 py-1 bg-white border border-[#E0E0E0] rounded hover:bg-[#F4F4F4] text-xs font-semibold text-[#161616]"
                    >
                      Reset Pwd
                    </button>
                    <button 
                      onClick={() => toggleStatus(user.id)}
                      className={`px-3 py-1 border border-[#E0E0E0] rounded text-xs font-semibold text-white transition-colors ${user.status === 'Active' ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'}`}
                    >
                      {user.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <button 
          onClick={() => onNavigate(1)}
          className="px-6 py-3 bg-white border-2 border-[#E0E0E0] hover:bg-[#F4F4F4] text-[#161616] font-semibold rounded-md text-sm transition-colors"
        >
          Back to Master Database
      </button>
     </div>
  );
}

// ============================================================================
// MODAL COMPONENTS
// ============================================================================

const ApplicationDetailModal = ({ isOpen, onClose, app }: { isOpen: boolean, onClose: () => void, app: Application | null }) => {
  if (!isOpen || !app) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 animate-fade-in max-h-[90vh] overflow-y-auto">
         <div className="flex justify-between items-start mb-6 pb-4 border-b border-[#E0E0E0]">
            <div>
               <h3 className="text-2xl font-bold text-[#161616] font-heading">{app.name}</h3>
               <p className="text-sm text-[#525252]">Application ID: {app.id}</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-100 rounded-full">
              <X size={24} />
            </button>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-4">
               <h4 className="font-bold text-sm uppercase text-[#525252] border-b pb-1">Student Details</h4>
               <div className="grid grid-cols-[100px_1fr] gap-2 text-sm">
                  <span className="text-gray-500">DOB:</span> <span className="font-medium">{app.dob}</span>
                  <span className="text-gray-500">Address:</span> <span className="font-medium">{app.address}</span>
                  <span className="text-gray-500">Submitted:</span> <span className="font-medium">{app.submitted} at {app.time}</span>
               </div>
            </div>
            <div className="space-y-4">
               <h4 className="font-bold text-sm uppercase text-[#525252] border-b pb-1">Guardian Details</h4>
               <div className="grid grid-cols-[100px_1fr] gap-2 text-sm">
                  <span className="text-gray-500">Name:</span> <span className="font-medium">{app.guardian}</span>
                  <span className="text-gray-500">Contact:</span> <span className="font-medium">+353 87 123 4567</span>
                  <span className="text-gray-500">Email:</span> <span className="font-medium">guardian@email.com</span>
               </div>
            </div>
         </div>

         <div className="mb-6">
            <h4 className="font-bold text-sm uppercase text-[#525252] border-b pb-2 mb-4">School Preferences</h4>
            <div className="flex flex-wrap gap-3">
               <div className="flex-1 min-w-[140px] p-3 bg-blue-50 border border-blue-200 rounded-lg text-center">
                  <div className="text-xs text-blue-500 font-bold mb-1">1st Preference</div>
                  <div className="font-bold text-[#161616] text-sm">{app.p1}</div>
               </div>
               <div className="flex-1 min-w-[140px] p-3 bg-gray-50 border border-gray-200 rounded-lg text-center">
                  <div className="text-xs text-gray-500 font-bold mb-1">2nd Preference</div>
                  <div className="font-bold text-[#161616] text-sm">{app.p2}</div>
               </div>
               <div className="flex-1 min-w-[140px] p-3 bg-gray-50 border border-gray-200 rounded-lg text-center">
                  <div className="text-xs text-gray-500 font-bold mb-1">3rd Preference</div>
                  <div className="font-bold text-[#161616] text-sm">{app.p3}</div>
               </div>
               <div className="flex-1 min-w-[140px] p-3 bg-gray-50 border border-gray-200 rounded-lg text-center">
                  <div className="text-xs text-gray-500 font-bold mb-1">4th Preference</div>
                  <div className="font-bold text-[#161616] text-sm">{app.p4}</div>
               </div>
            </div>
         </div>

         <div className="flex justify-end pt-4 border-t border-[#E0E0E0]">
            <button onClick={onClose} className="px-6 py-2 bg-[#fbbf24] hover:bg-amber-400 text-black font-bold rounded-lg transition-colors">Close</button>
         </div>
      </div>
    </div>
  );
};

const ConfirmDistributionModal = ({ 
  isOpen, 
  onClose, 
  onConfirm 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onConfirm: () => void; 
}) => {
  const [checks, setChecks] = useState({
    validated: false,
    seatsConfirmed: false,
    windowClosed: false,
    schoolsReady: false
  });

  if (!isOpen) return null;

  const allChecked = Object.values(checks).every(Boolean);
  
  const toggleCheck = (key: keyof typeof checks) => {
    setChecks(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-fade-in">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-[#161616] font-heading flex items-center gap-2">
            <AlertTriangle className="text-amber-500" size={24} /> Final Confirmation
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>
        
        <div className="mb-6 space-y-4">
          <p className="text-sm text-[#525252]">Please confirm the following requirements before proceeding:</p>
          
          <div className="space-y-3">
             <div 
               className="flex items-center gap-3 p-3 rounded-lg border cursor-pointer hover:bg-gray-50 transition-colors"
               onClick={() => toggleCheck('validated')}
             >
                {checks.validated ? <CheckSquare className="text-green-600" /> : <Square className="text-gray-400" />}
                <span className="text-sm font-medium">All applications submitted & validated</span>
             </div>
             <div 
               className="flex items-center gap-3 p-3 rounded-lg border cursor-pointer hover:bg-gray-50 transition-colors"
               onClick={() => toggleCheck('seatsConfirmed')}
             >
                {checks.seatsConfirmed ? <CheckSquare className="text-green-600" /> : <Square className="text-gray-400" />}
                <span className="text-sm font-medium">Schools have confirmed available seats</span>
             </div>
             <div 
               className="flex items-center gap-3 p-3 rounded-lg border cursor-pointer hover:bg-gray-50 transition-colors"
               onClick={() => toggleCheck('windowClosed')}
             >
                {checks.windowClosed ? <CheckSquare className="text-green-600" /> : <Square className="text-gray-400" />}
                <span className="text-sm font-medium">Application window officially closed</span>
             </div>
             <div 
               className="flex items-center gap-3 p-3 rounded-lg border cursor-pointer hover:bg-gray-50 transition-colors"
               onClick={() => toggleCheck('schoolsReady')}
             >
                {checks.schoolsReady ? <CheckSquare className="text-green-600" /> : <Square className="text-gray-400" />}
                <span className="text-sm font-medium">Schools notified & ready to process</span>
             </div>
          </div>
        </div>
        
        <div className="flex gap-3 justify-end">
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-white border border-[#E0E0E0] rounded hover:bg-[#F4F4F4] text-sm font-bold text-[#161616] transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={onConfirm}
            disabled={!allChecked}
            className={`px-4 py-2 text-black font-bold rounded text-sm shadow-sm transition-colors ${allChecked ? 'bg-[#fbbf24] hover:bg-amber-400' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
          >
            Distribute
          </button>
        </div>
      </div>
    </div>
  );
};


// ============================================================================
// SHARED FOOTER (From Admin Module)
// ============================================================================

function Footer() {
  return (
    <footer className="max-w-7xl mx-auto mt-12 text-center text-[11px] text-black font-medium space-y-6 pb-8">
      <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-2">
        <span>
          Powered by <strong className="font-extrabold">Unique Schools</strong>
        </span>
        <a href="#" className="hover:underline text-gray-800 transition-colors">
          Terms and conditions
        </a>
        <a href="#" className="hover:underline text-gray-800 transition-colors">
          Privacy Policy
        </a>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-1 text-gray-900">
        <span>Need Support - email</span>
        <a
          href="mailto:support@uniqueschools.ie"
          className="text-blue-700 font-bold hover:underline mx-1 transition-colors"
        >
          support@uniqueschools.ie
        </a>
        <span>and a member of the team will respond to you</span>
      </div>
    </footer>
  );
}

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

export default function GroupAdminPortal() {
  const [currentScreen, setCurrentScreen] = useState(1);
  const [distributionComplete, setDistributionComplete] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [currentRound, setCurrentRound] = useState(1); // Track locked state

  const handleConfirmDistribute = () => {
    setShowConfirmModal(false);
    // Simulate loading state if needed, then switch
    setTimeout(() => {
      setDistributionComplete(true);
      setCurrentScreen(3);
      setCurrentRound(2); // Unlock next round (conceptually)
      window.scrollTo(0, 0); 
    }, 500);
  };

  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#fcfcfc] flex flex-col text-[#161616] font-sans">
        <GlobalStyles />
        <Header onNavigate={setCurrentScreen} />
        
        {/* Dashboard Stats Row */}
        <div className="w-full max-w-[1400px] mx-auto p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard label="Total Applications" value="2,347" subtext="Across all schools in group" borderColor="#fbbf24" />
          <StatCard label="1st Preferences" value="856" subtext="Ready for distribution" borderColor="#F1C21B" />
          <StatCard 
            label="Distributed" 
            value={distributionComplete ? "856" : "0"} 
            subtext="Awaiting distribution" 
            borderColor="#24A148" 
          />
          <StatCard 
            label="Participating Schools" 
            value="5" 
            subtext="All active" 
            borderColor="#8A3FFC" 
            valueColor={distributionComplete ? "#24A148" : "#161616"}
          />
        </div>

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-[1400px] mx-auto px-8 pb-12">
          {currentScreen === 1 && <MasterDatabaseScreen onNavigate={setCurrentScreen} />}
          {currentScreen === 2 && <DistributionScreen onNavigate={setCurrentScreen} onDistribute={handleConfirmDistribute} currentRound={currentRound} />}
          {currentScreen === 3 && <TrackingScreen onNavigate={setCurrentScreen} />}
          {currentScreen === 4 && <UserManagementScreen onNavigate={setCurrentScreen} />}
        </main>

        <Footer />
      </div>
    </ToastProvider>
  );
}