import React, { useState, useEffect, useMemo } from 'react';
import {
  LayoutDashboard, Users, UserPlus, Calendar, Bell, CheckSquare,
  BarChart3, Settings, ShieldCheck, LogOut, Search, Clock, CheckCircle2,
  XCircle, CalendarCheck, Eye, Edit3, Trash2, MapPin, Phone, Mail,
  Briefcase, Heart, Send, Sparkles, Lock, Unlock, X, Check, AlertCircle,
  Globe, RefreshCw
} from 'lucide-react';

const TELEGRAM_URL = "https://t.me/+DMTHzizsjgA3MGQ1";
const ADMIN_PIN = "1234";

// Realistic Indian male and female natural profile portraits (non-AI photographic style)
const REALISTIC_INDIAN_PROFILES = [
  {
    name: "Neha Sharma",
    gender: "Female",
    age: 25,
    occupation: "Fashion Designer",
    maritalStatus: "Single",
    phone: "+91 98112 45890",
    email: "neha.sharma.del@example.com",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=600&q=80"
    ],
    location: "Connaught Place, New Delhi",
    notes: "Prefers calm cafe or lounge meeting near central Delhi."
  },
  {
    name: "Rohan Verma",
    gender: "Male",
    age: 28,
    occupation: "Software Engineer",
    maritalStatus: "Single",
    phone: "+91 98201 77412",
    email: "rohan.verma.mum@example.com",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80"
    ],
    location: "Bandra West, Mumbai",
    notes: "Available on weekday evenings after 6:30 PM."
  },
  {
    name: "Priya Nair",
    gender: "Female",
    age: 24,
    occupation: "Digital Marketer",
    maritalStatus: "Single",
    phone: "+91 98450 33198",
    email: "priya.nair.blr@example.com",
    photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80"
    ],
    location: "Indiranagar, Bengaluru",
    notes: "Looking for verified meeting slot with prior confirmation."
  },
  {
    name: "Aarav Malhotra",
    gender: "Male",
    age: 29,
    occupation: "Business Consultant",
    maritalStatus: "Single",
    phone: "+91 98180 61209",
    email: "aarav.malhotra.lko@example.com",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80"
    ],
    location: "Gomti Nagar, Lucknow",
    notes: "Prefers private hotel lounge or executive meeting space."
  },
  {
    name: "Ananya Singh",
    gender: "Female",
    age: 26,
    occupation: "Interior Architect",
    maritalStatus: "Single",
    phone: "+91 97174 88231",
    email: "ananya.singh.bly@example.com",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80"
    ],
    location: "Civil Lines, Bareilly",
    notes: "Confirmed slot preferred; punctual schedule required."
  },
  {
    name: "Vikram Rathore",
    gender: "Male",
    age: 27,
    occupation: "Hospitality Manager",
    maritalStatus: "Single",
    phone: "+91 98290 54110",
    email: "vikram.rathore.jpr@example.com",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
    ],
    location: "C-Scheme, Jaipur",
    notes: "Flexible timing in afternoon and early evening."
  },
  {
    name: "Meera Kulkarni",
    gender: "Female",
    age: 25,
    occupation: "Content Producer",
    maritalStatus: "Single",
    phone: "+91 98220 90456",
    email: "meera.kulkarni.pun@example.com",
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80"
    ],
    location: "Koregaon Park, Pune",
    notes: "Direct booking confirmation needed prior to dispatch."
  },
  {
    name: "Siddharth Joshi",
    gender: "Male",
    age: 30,
    occupation: "Finance Executive",
    maritalStatus: "Single",
    phone: "+91 98250 19874",
    email: "siddharth.joshi.amd@example.com",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80"
    ],
    location: "SG Highway, Ahmedabad",
    notes: "Prefers verified profile with immediate slot lock."
  }
];

const ALL_INDIA_LOCATIONS = {
  "All India": ["All Cities"],
  "Uttar Pradesh": ["All Cities", "Bareilly", "Lucknow", "Noida", "Ghaziabad", "Agra", "Varanasi", "Kanpur"],
  "Delhi": ["All Cities", "New Delhi", "South Delhi", "Rohini", "Dwarka"],
  "Maharashtra": ["All Cities", "Mumbai", "Pune", "Nagpur", "Thane"],
  "Rajasthan": ["All Cities", "Jaipur", "Udaipur", "Jodhpur"],
  "Karnataka": ["All Cities", "Bengaluru", "Mysuru"],
  "Gujarat": ["All Cities", "Ahmedabad", "Surat", "Vadodara"],
  "Punjab": ["All Cities", "Chandigarh", "Ludhiana", "Amritsar"]
};

const STAFF_MEMBERS = ["Robin", "Suman", "Coors", "Aarav", "Pooja"];
const STATUSES = ["Pending", "Approved", "Scheduled", "Completed", "Cancelled"];

const STATUS_BADGE = {
  Pending: "bg-amber-100 text-amber-800 border-amber-200",
  Approved: "bg-emerald-100 text-emerald-800 border-emerald-200",
  Scheduled: "bg-sky-100 text-sky-800 border-sky-200",
  Completed: "bg-violet-100 text-violet-800 border-violet-200",
  Cancelled: "bg-rose-100 text-rose-800 border-rose-200"
};

function createInitialClients() {
  const presets = [
    { id: "#C11228", profileIdx: 0, state: "Delhi", city: "New Delhi", status: "Pending", date: "05 Dec 2026, 04:00 PM", assignedTo: "Robin", fee: "₹1,499" },
    { id: "#C11227", profileIdx: 1, state: "Maharashtra", city: "Mumbai", status: "Approved", date: "05 Dec 2026, 05:30 PM", assignedTo: "Suman", fee: "₹1,999" },
    { id: "#C11226", profileIdx: 2, state: "Karnataka", city: "Bengaluru", status: "Scheduled", date: "05 Dec 2026, 07:00 PM", assignedTo: "Coors", fee: "₹1,799" },
    { id: "#C11225", profileIdx: 3, state: "Uttar Pradesh", city: "Lucknow", status: "Completed", date: "05 Dec 2026, 02:00 PM", assignedTo: "Robin", fee: "₹1,499" },
    { id: "#C11224", profileIdx: 4, state: "Uttar Pradesh", city: "Bareilly", status: "Pending", date: "05 Dec 2026, 06:00 PM", assignedTo: "Aarav", fee: "₹1,299" },
    { id: "#C11223", profileIdx: 5, state: "Rajasthan", city: "Jaipur", status: "Scheduled", date: "05 Dec 2026, 08:00 PM", assignedTo: "Pooja", fee: "₹1,499" },
    { id: "#C11222", profileIdx: 6, state: "Maharashtra", city: "Pune", status: "Approved", date: "06 Dec 2026, 03:00 PM", assignedTo: "Suman", fee: "₹1,799" },
    { id: "#C11221", profileIdx: 7, state: "Gujarat", city: "Ahmedabad", status: "Cancelled", date: "04 Dec 2026, 05:00 PM", assignedTo: "Robin", fee: "₹1,499" }
  ];

  return presets.map((p, idx) => {
    const base = REALISTIC_INDIAN_PROFILES[p.profileIdx];
    return {
      ...base,
      id: p.id,
      state: p.state,
      city: p.city,
      status: p.status,
      meetingDate: p.date,
      assignedTo: p.assignedTo,
      registrationDate: `0${(idx % 5) + 1} Dec 2026, 10:30 AM`,
      bookingFee: p.fee,
      isNew: false
    };
  });
}

export default function App() {
  const initialParam = typeof window !== "undefined"
    ? new URLSearchParams(window.location.search).get("view")
    : null;

  const [mode, setMode] = useState(initialParam === "admin" ? "admin" : "client");
  const [isClientLoggedIn, setIsClientLoggedIn] = useState(false);
  const [loginName, setLoginName] = useState("");
  const [loginPhone, setLoginPhone] = useState("");
  const [loginCity, setLoginCity] = useState("Bareilly");
  const [loginError, setLoginError] = useState("");

  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState("");
  const [adminPinError, setAdminPinError] = useState("");

  const [clients, setClients] = useState(createInitialClients);
  const [selectedClientId, setSelectedClientId] = useState("#C11228");
  const [selectedState, setSelectedState] = useState("All India");
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [autoLive, setAutoLive] = useState(true);
  const [liveTicker, setLiveTicker] = useState("Live sync active • Updates every 18s");

  // Booking & Registration Modal State
  const [bookingClient, setBookingClient] = useState(null);
  const [regForm, setRegForm] = useState({
    fullName: "",
    mobile: "",
    city: "",
    preferredSlot: "Today, 06:30 PM",
    paymentMethod: "UPI / QR Instant Pass",
    utrCode: ""
  });
  const [bookingSuccess, setBookingSuccess] = useState(null);

  // Slow, natural background status & profile update engine (every 18 seconds)
  useEffect(() => {
    if (!autoLive) return;

    const interval = setInterval(() => {
      setClients((prev) => {
        if (!prev.length) return prev;
        const updated = [...prev];
        const targetIndex = Math.floor(Math.random() * updated.length);
        const current = updated[targetIndex];

        const nextStatusMap = {
          Pending: "Approved",
          Approved: "Scheduled",
          Scheduled: "Completed",
          Completed: "Pending",
          Cancelled: "Pending"
        };

        const nextStatus = nextStatusMap[current.status] || "Approved";
        updated[targetIndex] = {
          ...current,
          status: nextStatus,
          isNew: true
        };

        setLiveTicker(
          `Updated ${current.name} (${current.city}) → ${nextStatus}`
        );
        return updated;
      });
    }, 18000);

    return () => clearInterval(interval);
  }, [autoLive]);

  const availableCities = useMemo(() => {
    return ALL_INDIA_LOCATIONS[selectedState] || ["All Cities"];
  }, [selectedState]);

  const filteredClients = useMemo(() => {
    return clients.filter((c) => {
      const matchState = selectedState === "All India" || c.state === selectedState;
      const matchCity = selectedCity === "All Cities" || c.city === selectedCity;
      const matchStatus = statusFilter === "All" || c.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q);
      return matchState && matchCity && matchStatus && matchSearch;
    });
  }, [clients, selectedState, selectedCity, statusFilter, searchQuery]);

  const selectedClient = useMemo(() => {
    return (
      clients.find((c) => c.id === selectedClientId) ||
      filteredClients[0] ||
      clients[0]
    );
  }, [clients, selectedClientId, filteredClients]);

  const stats = useMemo(() => {
    const baseList = clients.filter((c) => {
      const matchState = selectedState === "All India" || c.state === selectedState;
      const matchCity = selectedCity === "All Cities" || c.city === selectedCity;
      return matchState && matchCity;
    });

    return {
      total: baseList.length,
      pending: baseList.filter((c) => c.status === "Pending").length,
      approved: baseList.filter((c) => c.status === "Approved").length,
      scheduled: baseList.filter((c) => c.status === "Scheduled").length,
      completed: baseList.filter((c) => c.status === "Completed").length,
      cancelled: baseList.filter((c) => c.status === "Cancelled").length
    };
  }, [clients, selectedState, selectedCity]);

  const handleClientLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginName.trim() || loginPhone.trim().length < 10) {
      setLoginError("Please enter your name and valid 10-digit mobile number.");
      return;
    }
    setLoginError("");
    setIsClientLoggedIn(true);
    if (ALL_INDIA_LOCATIONS["Uttar Pradesh"].includes(loginCity)) {
      setSelectedState("Uttar Pradesh");
      setSelectedCity(loginCity);
    }
  };

  const handleAdminPinSubmit = (e) => {
    e.preventDefault();
    if (adminPinInput.trim() === ADMIN_PIN) {
      setIsAdminUnlocked(true);
      setAdminPinError("");
    } else {
      setAdminPinError("Invalid Admin PIN. Default PIN is 1234.");
    }
  };

  const openConfirmBookingModal = (client) => {
    setBookingClient(client);
    setBookingSuccess(null);
    setRegForm({
      fullName: loginName || "",
      mobile: loginPhone || "",
      city: client.city || loginCity || "",
      preferredSlot: client.meetingDate || "Today, 06:30 PM",
      paymentMethod: "UPI / QR Instant Pass",
      utrCode: ""
    });
  };

  const submitBookingRegistration = (e) => {
    e.preventDefault();
    if (!regForm.fullName.trim() || regForm.mobile.trim().length < 10) {
      return;
    }
    const bookingRef = "DB-" + Math.floor(100000 + Math.random() * 900000);
    setBookingSuccess({
      ref: bookingRef,
      profileName: bookingClient.name,
      city: bookingClient.city,
      fee: bookingClient.bookingFee,
      customerName: regForm.fullName,
      slot: regForm.preferredSlot
    });
  };

  const handleManualStatusChange = (clientId, newStatus) => {
    setClients((prev) =>
      prev.map((c) => (c.id === clientId ? { ...c, status: newStatus } : c))
    );
  };

  const handleDeleteClient = (clientId) => {
    setClients((prev) => prev.filter((c) => c.id !== clientId));
  };

  // Top Brand & Mode Bar (Always accessible)
  const renderTopBrandBar = () => (
    <div className="bg-slate-950 text-white border-b border-slate-800 px-4 py-2.5">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-600 to-pink-500 flex items-center justify-center font-bold text-sm shadow">
            DB
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold tracking-wide text-sm sm:text-base">
                Danny Boss (डेनी बॉस)
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                All-India Live
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              {liveTicker}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs transition"
          >
            <Send className="w-3.5 h-3.5" />
            Telegram Channel
          </a>

          <button
            type="button"
            onClick={() => {
              setMode("client");
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              mode === "client"
                ? "bg-pink-600 text-white"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            Client Portal
          </button>

          <button
            type="button"
            onClick={() => {
              setMode("admin");
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1 ${
              mode === "admin"
                ? "bg-amber-500 text-slate-950 font-semibold"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            {isAdminUnlocked ? (
              <Unlock className="w-3.5 h-3.5" />
            ) : (
              <Lock className="w-3.5 h-3.5" />
            )}
            Admin Dashboard
          </button>
        </div>
      </div>
    </div>
  );

  // Client Login Screen when customer opens the portal link
  if (mode === "client" && !isClientLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-rose-950 text-white flex flex-col">
        {renderTopBrandBar()}

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/15 text-pink-300 text-xs font-medium mb-3 border border-pink-500/30">
                <Sparkles className="w-3.5 h-3.5" />
                Danny Boss Member Access
              </div>
              <h1 className="text-2xl font-bold">Client Login Portal</h1>
              <p className="text-sm text-slate-400 mt-1">
                Sign in to view live All-India profiles, meeting slots & status
              </p>
            </div>

            <form onSubmit={handleClientLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Your Full Name
                </label>
                <input
                  type="text"
                  value={loginName}
                  onChange={(e) => setLoginName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-pink-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={loginPhone}
                  onChange={(e) => setLoginPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-pink-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Preferred City
                </label>
                <select
                  value={loginCity}
                  onChange={(e) => setLoginCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-pink-500"
                >
                  <option value="Bareilly">Bareilly (Uttar Pradesh)</option>
                  <option value="Lucknow">Lucknow (Uttar Pradesh)</option>
                  <option value="New Delhi">New Delhi (Delhi)</option>
                  <option value="Mumbai">Mumbai (Maharashtra)</option>
                  <option value="Pune">Pune (Maharashtra)</option>
                  <option value="Jaipur">Jaipur (Rajasthan)</option>
                  <option value="Bengaluru">Bengaluru (Karnataka)</option>
                  <option value="Ahmedabad">Ahmedabad (Gujarat)</option>
                </select>
              </div>

              {loginError && (
                <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 font-semibold text-sm shadow-lg transition"
              >
                Login & Enter Live Portal
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-slate-800 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setLoginName("Guest Member");
                  setLoginPhone("9800000000");
                  setIsClientLoggedIn(true);
                }}
                className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 font-medium transition"
              >
                Quick Guest Preview Access
              </button>

              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 text-sky-300 text-xs font-semibold flex items-center justify-center gap-2 transition"
              >
                <Send className="w-3.5 h-3.5" />
                Join Official Telegram Channel (Danny Boss)
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Admin PIN Lock Screen
  if (mode === "admin" && !isAdminUnlocked) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col">
        {renderTopBrandBar()}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-2 text-amber-400 mb-2">
              <ShieldCheck className="w-5 h-5" />
              <h2 className="font-bold text-lg">Danny Boss Admin Access</h2>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              Enter your 4-digit Admin PIN to manage live clients, statuses, and automation.
            </p>
            <form onSubmit={handleAdminPinSubmit} className="space-y-3">
              <input
                type="password"
                value={adminPinInput}
                onChange={(e) => setAdminPinInput(e.target.value)}
                placeholder="Enter PIN (Default: 1234)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
              />
              {adminPinError && (
                <p className="text-xs text-rose-400">{adminPinError}</p>
              )}
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition"
              >
                Unlock Admin Dashboard
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const kpiCards = [
    { label: "Total Clients", value: stats.total, sub: "All-India Active", filterKey: "All", color: "text-indigo-600 bg-indigo-50" },
    { label: "Pending", value: stats.pending, sub: "Action / Queue", filterKey: "Pending", color: "text-amber-600 bg-amber-50" },
    { label: "Approved", value: stats.approved, sub: "Verified Profiles", filterKey: "Approved", color: "text-emerald-600 bg-emerald-50" },
    { label: "Scheduled", value: stats.scheduled, sub: "Slots Reserved", filterKey: "Scheduled", color: "text-sky-600 bg-sky-50" },
    { label: "Completed", value: stats.completed, sub: "Meetings Done", filterKey: "Completed", color: "text-violet-600 bg-violet-50" },
    { label: "Cancelled", value: stats.cancelled, sub: "Closed Slots", filterKey: "Cancelled", color: "text-rose-600 bg-rose-50" }
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col">
      {renderTopBrandBar()}

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {/* Left Sidebar */}
        <aside className="hidden lg:flex w-64 flex-col bg-slate-900 text-slate-200 border-r border-slate-800">
          <div className="p-5 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <Heart className="w-5 h-5 text-pink-500 fill-pink-500" />
              <span className="font-bold text-base tracking-tight text-white">
                Danny Boss CRM
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {mode === "admin" ? "Owner Control Console" : `Logged in: ${loginName || "Member"}`}
            </p>
          </div>

          <nav className="flex-1 p-3 space-y-1 text-sm">
            {[
              { name: "Dashboard", icon: LayoutDashboard },
              { name: "Clients", icon: Users },
              { name: "Meetings", icon: Calendar },
              { name: "Follow-up", icon: CheckSquare },
              { name: "Reports", icon: BarChart3 },
              { name: "Settings", icon: Settings }
            ].map((item) => {
              const Icon = item.icon;
              const active = activeNav === item.name;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveNav(item.name)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition text-left ${
                    active
                      ? "bg-pink-600 text-white font-semibold"
                      : "text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-slate-800 space-y-2.5">
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs flex items-center justify-center gap-2 transition"
            >
              <Send className="w-3.5 h-3.5" />
              Open Telegram
            </a>

            <button
              type="button"
              onClick={() => {
                if (mode === "admin") {
                  setIsAdminUnlocked(false);
                  setMode("client");
                } else {
                  setIsClientLoggedIn(false);
                }
              }}
              className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center justify-center gap-1.5 transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              {mode === "admin" ? "Lock Admin" : "Logout"}
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 space-y-6">
          {/* Header & All-India Filters */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {mode === "admin"
                    ? "Danny Boss — Live All-India Control Panel"
                    : "Danny Boss — Live Profiles & Meeting Slots"}
                </h1>
                <p className="text-xs sm:text-sm text-slate-500">
                  Showing {selectedState} • {selectedCity} • Automatic status cycle every 18 seconds
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => setAutoLive((v) => !v)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition ${
                    autoLive
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-slate-100 text-slate-600 border-slate-200"
                  }`}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${autoLive ? "animate-spin" : ""}`} style={autoLive ? { animationDuration: "6s" } : undefined} />
                  {autoLive ? "Auto-Update: ON (Slow)" : "Auto-Update: PAUSED"}
                </button>

                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs flex items-center gap-1.5 transition"
                >
                  <Send className="w-3.5 h-3.5" />
                  Telegram
                </a>
              </div>
            </div>

            {/* State, City & Search Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-[11px] font-semibold uppercase text-slate-500 mb-1">
                  State (All India)
                </label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <select
                    value={selectedState}
                    onChange={(e) => {
                      setSelectedState(e.target.value);
                      setSelectedCity("All Cities");
                    }}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium focus:outline-none focus:border-pink-500"
                  >
                    {Object.keys(ALL_INDIA_LOCATIONS).map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase text-slate-500 mb-1">
                  City
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium focus:outline-none focus:border-pink-500"
                  >
                    {availableCities.map((ct) => (
                      <option key={ct} value={ct}>
                        {ct}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold uppercase text-slate-500 mb-1">
                  Search Name, City or ID
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search profiles across India (e.g. Neha, Rohan, Bareilly, Mumbai)..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-pink-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* KPI Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {kpiCards.map((card) => {
              const isSelected = statusFilter === card.filterKey;
              return (
                <button
                  key={card.label}
                  type="button"
                  onClick={() => setStatusFilter(card.filterKey)}
                  className={`text-left bg-white rounded-2xl p-4 border transition shadow-sm ${
                    isSelected
                      ? "border-pink-500 ring-2 ring-pink-500/20"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className={`inline-flex px-2 py-0.5 rounded-md text-[11px] font-semibold ${card.color}`}>
                    {card.label}
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mt-2">
                    {card.value}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {card.sub}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Clients Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-base text-slate-900">
                  Live Profiles & Meeting Queue ({filteredClients.length})
                </h2>
                {statusFilter !== "All" && (
                  <button
                    type="button"
                    onClick={() => setStatusFilter("All")}
                    className="text-xs px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium"
                  >
                    Clear Filter: {statusFilter} ×
                  </button>
                )}
              </div>
              <span className="text-xs text-slate-500">
                Click any profile row to inspect details or confirm meeting
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-[11px] uppercase border-b border-slate-200">
                    <th className="py-3 px-4">ID</th>
                    <th className="py-3 px-4">Profile</th>
                    <th className="py-3 px-4">Age / Gender</th>
                    <th className="py-3 px-4">City & State</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Meeting Slot</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredClients.map((client) => {
                    const activeRow = selectedClient?.id === client.id;
                    return (
                      <tr
                        key={client.id}
                        onClick={() => setSelectedClientId(client.id)}
                        className={`cursor-pointer transition ${
                          activeRow ? "bg-pink-50/60" : "hover:bg-slate-50"
                        }`}
                      >
                        <td className="py-3 px-4 font-mono text-xs text-slate-500">
                          {client.id}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={client.photo}
                              alt={client.name}
                              className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                            />
                            <div>
                              <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                                <span>{client.name}</span>
                                {client.isNew && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 font-bold">
                                    LIVE
                                  </span>
                                )}
                              </div>
                              <div className="text-xs text-slate-500">
                                {client.occupation}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-slate-700">
                          {client.age} yrs • {client.gender}
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-medium text-slate-800">{client.city}</div>
                          <div className="text-xs text-slate-500">{client.state}</div>
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${
                              STATUS_BADGE[client.status] || "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {client.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600">
                          {client.meetingDate}
                        </td>
                        <td
                          className="py-3 px-4 text-right"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() => openConfirmBookingModal(client)}
                            className="px-3 py-1.5 rounded-lg bg-pink-600 hover:bg-pink-500 text-white text-xs font-semibold transition"
                          >
                            Confirm Meeting
                          </button>
                        </td>
                      </tr>
                    );
                  })}

                  {filteredClients.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-sm text-slate-500">
                        No profiles found for the selected filter. Try resetting State/City or Status.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Selected Profile Detail Card */}
          {selectedClient && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-pink-600">
                    Selected Profile Detail
                  </span>
                  <h3 className="text-xl font-bold text-slate-900">
                    {selectedClient.name} ({selectedClient.id})
                  </h3>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {mode === "admin" && (
                    <select
                      value={selectedClient.status}
                      onChange={(e) =>
                        handleManualStatusChange(selectedClient.id, e.target.value)
                      }
                      className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-slate-50"
                    >
                      {STATUSES.map((st) => (
                        <option key={st} value={st}>
                          Status: {st}
                        </option>
                      ))}
                    </select>
                  )}

                  <button
                    type="button"
                    onClick={() => openConfirmBookingModal(selectedClient)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white text-xs font-semibold shadow transition"
                  >
                    Confirm Meeting & Register ({selectedClient.bookingFee})
                  </button>

                  {mode === "admin" && (
                    <button
                      type="button"
                      onClick={() => handleDeleteClient(selectedClient.id)}
                      className="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold border border-rose-200 transition"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-5">
                <div className="space-y-3">
                  <img
                    src={selectedClient.photo}
                    alt={selectedClient.name}
                    className="w-full h-64 object-cover rounded-2xl border border-slate-200"
                  />
                  <div className="grid grid-cols-4 gap-2">
                    {selectedClient.gallery.map((imgUrl, idx) => (
                      <img
                        key={idx}
                        src={imgUrl}
                        alt={`${selectedClient.name} ${idx + 1}`}
                        className="w-full h-16 object-cover rounded-lg border border-slate-200"
                      />
                    ))}
                  </div>
                </div>

                <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-xs text-slate-400">Full Name & Age</div>
                    <div className="font-semibold text-slate-900 mt-0.5">
                      {selectedClient.name}, {selectedClient.age} yrs ({selectedClient.gender})
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-xs text-slate-400">City & State</div>
                    <div className="font-semibold text-slate-900 mt-0.5">
                      {selectedClient.city}, {selectedClient.state}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-xs text-slate-400">Occupation</div>
                    <div className="font-semibold text-slate-900 mt-0.5">
                      {selectedClient.occupation}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-xs text-slate-400">Current Status & Slot Fee</div>
                    <div className="font-semibold text-slate-900 mt-0.5">
                      {selectedClient.status} • {selectedClient.bookingFee}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-xs text-slate-400">Preferred Meeting Time</div>
                    <div className="font-semibold text-slate-900 mt-0.5">
                      {selectedClient.meetingDate}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-xs text-slate-400">Meeting Area</div>
                    <div className="font-semibold text-slate-900 mt-0.5">
                      {selectedClient.location}
                    </div>
                  </div>

                  <div className="sm:col-span-2 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-xs text-slate-400">Coordinator Notes</div>
                    <div className="text-slate-700 mt-0.5">
                      {selectedClient.notes}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Confirm Meeting Registration & Payment Booking Popup */}
      {bookingClient && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative">
            <button
              type="button"
              onClick={() => {
                setBookingClient(null);
                setBookingSuccess(null);
              }}
              className="absolute right-4 top-4 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            {!bookingSuccess ? (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={bookingClient.photo}
                    alt={bookingClient.name}
                    className="w-12 h-12 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <span className="text-[11px] font-semibold uppercase text-pink-600">
                      Danny Boss — Meeting Registration
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">
                      Confirm Meeting with {bookingClient.name}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {bookingClient.city}, {bookingClient.state} • Slot Pass: {bookingClient.bookingFee}
                    </p>
                  </div>
                </div>

                <form onSubmit={submitBookingRegistration} className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={regForm.fullName}
                      onChange={(e) => setRegForm({ ...regForm, fullName: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-pink-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={regForm.mobile}
                        onChange={(e) => setRegForm({ ...regForm, mobile: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-pink-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Your City
                      </label>
                      <input
                        type="text"
                        required
                        value={regForm.city}
                        onChange={(e) => setRegForm({ ...regForm, city: e.target.value })}
                        placeholder="City name"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-pink-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Preferred Slot
                    </label>
                    <input
                      type="text"
                      value={regForm.preferredSlot}
                      onChange={(e) => setRegForm({ ...regForm, preferredSlot: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-pink-500"
                    />
                  </div>

                  <div className="p-3.5 rounded-xl bg-pink-50 border border-pink-200 space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-pink-950">
                      <span>Booking / Verification Pass</span>
                      <span className="text-sm font-bold text-pink-700">{bookingClient.bookingFee}</span>
                    </div>
                    <select
                      value={regForm.paymentMethod}
                      onChange={(e) => setRegForm({ ...regForm, paymentMethod: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-pink-200 bg-white text-xs font-medium"
                    >
                      <option value="UPI / QR Instant Pass">UPI / QR Instant Pass</option>
                      <option value="Bank Transfer / IMPS">Bank Transfer / IMPS</option>
                      <option value="Telegram Desk Confirmation">Telegram Desk Confirmation</option>
                    </select>
                    <input
                      type="text"
                      value={regForm.utrCode}
                      onChange={(e) => setRegForm({ ...regForm, utrCode: e.target.value })}
                      placeholder="Optional UTR / Transaction Reference"
                      className="w-full px-3 py-1.5 rounded-lg border border-pink-200 bg-white text-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-semibold text-sm shadow transition"
                  >
                    Submit Registration & Lock Slot ({bookingClient.bookingFee})
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-3 space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  Registration Request Recorded
                </h3>
                <p className="text-xs text-slate-600">
                  Reference ID: <span className="font-mono font-bold text-slate-900">{bookingSuccess.ref}</span>
                </p>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs space-y-1">
                  <div><strong>Member:</strong> {bookingSuccess.customerName}</div>
                  <div><strong>Profile:</strong> {bookingSuccess.profileName} ({bookingSuccess.city})</div>
                  <div><strong>Slot:</strong> {bookingSuccess.slot}</div>
                  <div><strong>Pass Amount:</strong> {bookingSuccess.fee}</div>
                </div>

                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs flex items-center justify-center gap-2 transition"
                >
                  <Send className="w-3.5 h-3.5" />
                  Share Reference on Telegram for Fast Approval
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
