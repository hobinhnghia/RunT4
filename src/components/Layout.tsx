import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  Home, 
  Users, 
  User as UserIcon, 
  Flame, 
  Zap, 
  Wind, 
  BookOpen,
  ChevronDown,
  TrendingUp,
  Trophy,
  Award,
  Settings,
  Pencil,
  Footprints,
  Target,
  CheckCircle,
  Plus,
  History,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  ChevronLeft,
  LogOut,
  Mail,
  Lock,
  User
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  sendEmailVerification,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail
} from 'firebase/auth';
import { auth } from '../firebase';

export const Header = () => {
  const { profile } = useAuth();
  
  return (
    <header className="px-6 py-4 bg-[#f7fee7]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-lime-400 rounded-xl flex items-center justify-center shadow-sm">
            <Activity className="text-[#064e3b] w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-[#064e3b]">SADORA RUNNING</span>
        </div>
        <div className="w-10 h-10 rounded-full border-2 border-white shadow-sm overflow-hidden">
          <img 
            src={profile?.photoURL || "https://i.pravatar.cc/150?u=1"} 
            alt="User" 
            className="w-full h-full object-cover" 
          />
        </div>
      </div>
    </header>
  );
};

export const CountdownCard = () => {
  return (
    <div className="mx-4 mb-6 bg-[#064e3b] rounded-[40px] p-8 text-white relative overflow-hidden">
      <div className="relative z-10">
        <p className="text-lime-400/80 text-xs font-bold uppercase tracking-widest mb-1">Mùa 7 - SARC RACE</p>
        <h2 className="text-xl font-black mb-6">KẾT THÚC SAU</h2>
        
        <div className="flex gap-6">
          <div className="text-center">
            <p className="text-4xl font-black">27</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-lime-400/60 mt-1">Ngày</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-black">8</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-lime-400/60 mt-1">Giờ</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-black">7</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-lime-400/60 mt-1">Phút</p>
          </div>
        </div>
      </div>
      <div className="absolute top-1/2 -right-12 -translate-y-1/2 w-48 h-48 bg-lime-400/10 rounded-full border-[12px] border-lime-400/5" />
    </div>
  );
};

export const ProgressCard = () => {
  const { profile } = useAuth();
  const distance = profile?.stats?.distance || 0;
  const goal = profile?.stats?.goal || 100;
  const progress = Math.min(100, Math.round((distance / goal) * 100));

  return (
    <div className="mx-4 mb-6 bg-white rounded-[40px] p-8 shadow-sm border border-gray-100">
      <div className="flex justify-between items-start mb-2">
        <div>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Tiến độ cá nhân</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black text-[#064e3b]">{distance}</span>
            <span className="text-xl font-bold text-[#064e3b]">km</span>
          </div>
        </div>
        <div className="w-12 h-12 bg-lime-50 rounded-2xl flex items-center justify-center">
          <TrendingUp className="text-lime-600 w-6 h-6" />
        </div>
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2">
          <span className="text-[#064e3b]">Hoàn thành</span>
          <span className="text-[#064e3b]">{progress}%</span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-[#064e3b] rounded-full transition-all duration-1000" style={{ width: `${progress}%` }} />
        </div>
      </div>
      
      <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Mục tiêu: {goal} km</p>
    </div>
  );
};

export const StatsGrid = () => {
  const { profile } = useAuth();
  const distance = profile?.stats?.distance || 0;
  const runs = profile?.stats?.runs || 0;
  const pace = profile?.stats?.pace || '0:00';

  const stats = [
    { label: 'Quãng đường', name: 'Cá nhân', value: distance.toString(), unit: 'km', icon: Flame, color: 'bg-orange-50 text-orange-500' },
    { label: 'Số lần chạy', name: 'Cá nhân', value: runs.toString(), unit: 'lần', icon: Zap, color: 'bg-lime-50 text-lime-500' },
    { label: 'Pace trung bình', name: 'Cá nhân', value: pace, unit: 'min/km', icon: Wind, color: 'bg-blue-50 text-blue-500' },
    { label: 'Mục tiêu tháng', name: 'Cá nhân', value: (profile?.stats?.goal || 100).toString(), unit: 'km', icon: Target, color: 'bg-emerald-50 text-emerald-500' },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 mx-4 mb-6">
      {stats.map((stat, i) => (
        <div key={i} className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100">
          <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-4", stat.color)}>
            <stat.icon size={20} />
          </div>
          <p className="text-gray-400 text-[8px] font-bold uppercase tracking-widest mb-1">{stat.label}</p>
          <p className="text-gray-600 text-[10px] font-bold mb-2">{stat.name}</p>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-black text-[#064e3b]">{stat.value}</span>
            <span className="text-[10px] font-bold text-gray-400 uppercase">{stat.unit}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export const LeaderboardList = () => {
  const { profile } = useAuth();
  const [showAll, setShowAll] = useState(false);
  
  const topRunners = [
    { rank: 2, name: "Trung Black", distance: "13.45", avatar: "https://i.pravatar.cc/150?u=2", progress: 12, color: "bg-gray-100" },
    { rank: 1, name: "Hoàng Nam", distance: "15.20", avatar: "https://i.pravatar.cc/150?u=1", progress: 15, color: "bg-lime-400" },
    { rank: 3, name: "Minh Anh", distance: "11.10", avatar: "https://i.pravatar.cc/150?u=3", progress: 10, color: "bg-orange-100" },
  ];

  const otherRunners = [
    { rank: 4, name: "Hiệp", distance: "9", avatar: "https://i.pravatar.cc/150?u=4", progress: 3 },
    { rank: 5, name: "Tien Hoang", distance: "8.58", avatar: "https://i.pravatar.cc/150?u=5", progress: 7 },
    { rank: 6, name: "Bình Nguyễn", distance: "8.51", avatar: "https://i.pravatar.cc/150?u=6", progress: 5 },
    { rank: 7, name: "Sam", distance: "8.5", avatar: "https://i.pravatar.cc/150?u=7", progress: 7 },
    { rank: 8, name: "Lê Nguyễn", distance: "8.37", avatar: "https://i.pravatar.cc/150?u=8", progress: 5 },
    { rank: 9, name: "Phu Nguyen", distance: "6.16", avatar: "https://i.pravatar.cc/150?u=9", progress: 4 },
    { 
      rank: 10, 
      name: profile?.displayName || "Bạn", 
      distance: (profile?.stats?.distance || 0).toString(), 
      avatar: profile?.photoURL || "https://i.pravatar.cc/150?u=10", 
      progress: profile?.stats?.goal ? Math.round((profile.stats.distance / profile.stats.goal) * 100) : 0,
      isMe: true
    },
    { rank: 11, name: "Quốc Anh", distance: "5.50", avatar: "https://i.pravatar.cc/150?u=11", progress: 3 },
    { rank: 12, name: "Thanh Tùng", distance: "5.20", avatar: "https://i.pravatar.cc/150?u=12", progress: 3 },
    { rank: 13, name: "Hải Yến", distance: "4.80", avatar: "https://i.pravatar.cc/150?u=13", progress: 2 },
  ];

  const displayedRunners = showAll ? otherRunners : otherRunners.slice(0, 5);

  return (
    <div className="mx-4 mb-24">
      {/* Podium Section */}
      <div className="flex items-end justify-center gap-2 mb-8 px-4 h-64">
        {/* Rank 2 */}
        <div className="flex flex-col items-center flex-1">
          <div className="relative mb-2">
            <img src={topRunners[0].avatar} alt={topRunners[0].name} className="w-16 h-16 rounded-full border-4 border-white shadow-md object-cover" />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gray-400 rounded-full flex items-center justify-center text-white text-[10px] font-black border-2 border-white">2</div>
          </div>
          <div className="bg-white rounded-t-2xl w-full pt-4 pb-6 flex flex-col items-center shadow-sm border border-gray-100 h-24">
            <p className="text-[10px] font-black text-[#064e3b] truncate w-full px-2 text-center">{topRunners[0].name}</p>
            <p className="text-xs font-black text-gray-400">{topRunners[0].distance}k</p>
          </div>
        </div>

        {/* Rank 1 */}
        <div className="flex flex-col items-center flex-1 z-10">
          <div className="relative mb-2 scale-110">
            <img src={topRunners[1].avatar} alt={topRunners[1].name} className="w-20 h-20 rounded-full border-4 border-lime-400 shadow-xl object-cover" />
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-lime-400 rounded-full flex items-center justify-center text-[#064e3b] text-xs font-black border-2 border-white shadow-lg">
              <Trophy size={14} />
            </div>
          </div>
          <div className="bg-[#064e3b] rounded-t-3xl w-full pt-6 pb-8 flex flex-col items-center shadow-xl h-32">
            <p className="text-xs font-black text-white truncate w-full px-2 text-center">{topRunners[1].name}</p>
            <p className="text-sm font-black text-lime-400">{topRunners[1].distance}k</p>
          </div>
        </div>

        {/* Rank 3 */}
        <div className="flex flex-col items-center flex-1">
          <div className="relative mb-2">
            <img src={topRunners[2].avatar} alt={topRunners[2].name} className="w-16 h-16 rounded-full border-4 border-white shadow-md object-cover" />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-orange-400 rounded-full flex items-center justify-center text-white text-[10px] font-black border-2 border-white">3</div>
          </div>
          <div className="bg-white rounded-t-2xl w-full pt-4 pb-6 flex flex-col items-center shadow-sm border border-gray-100 h-20">
            <p className="text-[10px] font-black text-[#064e3b] truncate w-full px-2 text-center">{topRunners[2].name}</p>
            <p className="text-xs font-black text-gray-400">{topRunners[2].distance}k</p>
          </div>
        </div>
      </div>

      {/* List Section */}
      <div className="bg-white rounded-[40px] p-8 shadow-sm border border-gray-100">
        <div className="space-y-8">
          <AnimatePresence mode="popLayout">
            {displayedRunners.map((runner, i) => (
              <motion.div 
                key={runner.rank}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
                className={cn("flex items-center gap-4 p-2 rounded-2xl transition-colors", (runner as any).isMe && "bg-lime-50 border border-lime-100")}
              >
                <span className="w-6 text-gray-200 font-black text-lg">{runner.rank}</span>
                <img src={runner.avatar} alt={runner.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className={cn("font-bold text-gray-700", (runner as any).isMe && "text-[#064e3b]")}>{runner.name} {(runner as any).isMe && "(Bạn)"}</span>
                    <div className="flex items-baseline gap-0.5">
                      <span className="font-black text-gray-700">{runner.distance}</span>
                      <span className="text-[10px] font-bold text-gray-400 uppercase">k</span>
                    </div>
                  </div>
                  <div className="relative h-1.5 bg-gray-50 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, (runner as any).isMe ? runner.progress : runner.progress * 5)}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="absolute h-full bg-[#064e3b] rounded-full" 
                    />
                  </div>
                  <div className="text-right mt-1">
                    <span className="text-[8px] font-bold text-gray-300 uppercase">{runner.progress}%</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        <button 
          onClick={() => setShowAll(!showAll)}
          className="w-full mt-10 py-4 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#064e3b] border-t border-gray-50"
        >
          {showAll ? "Thu gọn" : "Xem tất cả 24 thành viên"} <ChevronDown className={cn("transition-transform", showAll && "rotate-180")} size={14} />
        </button>
      </div>
    </div>
  );
};

export const TeamsView = () => {
  const teams = [
    { 
      name: "Đội Xanh", 
      distance: "23.7", 
      goal: "1100", 
      progress: "2.2", 
      members: 7, 
      color: "bg-emerald-600", 
      lightColor: "bg-emerald-50", 
      textColor: "text-emerald-600",
      isLeader: false
    },
    { 
      name: "Đội Đỏ", 
      distance: "33.9", 
      goal: "1330", 
      progress: "2.5", 
      members: 9, 
      color: "bg-red-600", 
      lightColor: "bg-red-50", 
      textColor: "text-red-600",
      isLeader: false
    },
    { 
      name: "Đội Tím", 
      distance: "51.9", 
      goal: "1090", 
      progress: "4.8", 
      members: 8, 
      color: "bg-purple-600", 
      lightColor: "bg-purple-50", 
      textColor: "text-purple-600",
      isLeader: true
    },
  ];

  // Sort teams to show leader at bottom or as per image order (Xanh, Đỏ, Tím)
  const displayTeams = [...teams].sort((a, b) => {
    if (a.name === "Đội Xanh") return -1;
    if (b.name === "Đội Xanh") return 1;
    if (a.name === "Đội Đỏ") return -1;
    return 1;
  });

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-24 pt-4"
    >
      {/* Header Section */}
      <div className="flex flex-col items-center pt-4 px-6 text-center mb-8 mx-4">
        <div className="bg-lime-100 text-[#064e3b] px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
          <Wind size={12} /> ĐẤU TRƯỜNG SARC
        </div>
        <h1 className="text-4xl font-black text-[#064e3b] mt-6 tracking-tighter">TAM HÙNG TRANH BÁ</h1>
        <p className="text-gray-500 text-sm mt-2 font-medium">Cuộc đua khốc liệt giữa ba thế lực</p>
      </div>

      {/* Summary Card */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mx-4 mb-10 bg-white rounded-[40px] p-8 shadow-xl shadow-emerald-900/5 border border-gray-100 relative overflow-hidden"
      >
        {/* Trophy Background */}
        <div className="absolute top-1/2 right-4 -translate-y-1/2 opacity-[0.03] pointer-events-none">
          <Trophy size={200} />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-2">TỔNG QUÃNG ĐƯỜNG CLB</p>
          <div className="flex items-baseline gap-2 mb-8">
            <span className="text-5xl font-black text-[#064e3b]">110</span>
            <span className="text-2xl font-bold text-gray-400">KM</span>
          </div>

          <div className="flex items-center gap-4 mb-12">
            <div className="w-14 h-14 bg-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-200">
              <Award className="text-white w-8 h-8" />
            </div>
            <div className="text-left">
              <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">ĐANG DẪN ĐẦU</p>
              <p className="text-2xl font-black text-[#064e3b]">ĐỘI TÍM</p>
            </div>
          </div>

          <div className="w-full grid grid-cols-3 gap-4 pt-8 border-t border-gray-50">
            {displayTeams.map((team, i) => (
              <div key={i} className="text-center">
                <div className={cn("h-1.5 w-full rounded-full mb-3", team.lightColor)}>
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: team.name === "Đội Tím" ? '100%' : team.name === "Đội Đỏ" ? '65%' : '45%' }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className={cn("h-full rounded-full", team.color)} 
                  />
                </div>
                <p className="text-gray-400 text-[8px] font-bold uppercase tracking-widest mb-1">{team.name.toUpperCase()}</p>
                <p className="text-lg font-black text-[#064e3b]">{team.distance}k</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Team Detail Cards */}
      <div className="mx-4 space-y-6">
        {displayTeams.map((team, i) => (
          <motion.div 
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className={cn(
              "bg-white rounded-[48px] p-8 shadow-sm border relative",
              team.isLeader ? "border-purple-600" : "border-gray-100"
            )}
          >
            {/* Team Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center">
                <div className={cn("w-16 h-16 rounded-full flex items-center justify-center shadow-lg", team.color)}>
                  <Users className="text-white w-8 h-8" />
                </div>
                <div className="ml-5">
                  <h3 className="text-3xl font-black text-[#064e3b] tracking-tight">{team.name}</h3>
                  <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 mt-1">
                    <Users size={12} /> {team.members} CHIẾN BINH
                  </p>
                </div>
              </div>
              {team.isLeader && (
                <div className="bg-purple-600 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg shadow-purple-200">
                  <ShieldCheck size={12} className="text-purple-200" />
                  <span className="text-[10px] font-black uppercase tracking-widest">THỐNG TRỊ</span>
                </div>
              )}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className={cn("rounded-[32px] p-6", team.lightColor)}>
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp size={12} className="text-gray-400" />
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">ĐÃ CHẠY</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-[#064e3b]">{team.distance}</span>
                  <span className="text-xs font-bold text-gray-400 uppercase">km</span>
                </div>
              </div>

              <div className="bg-gray-50 rounded-[32px] p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Target size={12} className="text-gray-400" />
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">MỤC TIÊU</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-[#064e3b]">{team.goal}</span>
                  <span className="text-xs font-bold text-gray-400 uppercase">km</span>
                </div>
              </div>
            </div>

            {/* Progress Section */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">TIẾN ĐỘ HOÀN THÀNH</span>
                <span className="text-2xl font-black text-[#064e3b]">{team.progress}%</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden relative">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${team.progress}%` }}
                  transition={{ duration: 1.5, delay: 0.5 + i * 0.1 }}
                  className={cn("h-full rounded-full relative", team.color)}
                >
                  <div className="absolute right-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full shadow-sm" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export const ProfileView = () => {
  const { profile, updateProfile, signOut } = useAuth();
  const [name, setName] = useState(profile?.displayName || "");
  const [avatar, setAvatar] = useState(profile?.photoURL || "https://i.pravatar.cc/150?u=1");
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [goalInput, setGoalInput] = useState(profile?.stats?.goal?.toString() || "100");
  const [runDistance, setRunDistance] = useState("");
  const [runPace, setRunPace] = useState("");
  const [isSubmittingRun, setIsSubmittingRun] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        setAvatar(base64);
        await updateProfile({ photoURL: base64 });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNameSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      await updateProfile({ displayName: name });
      setIsEditingName(false);
    }
  };

  const handleGoalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newGoal = parseInt(goalInput);
    if (!isNaN(newGoal) && newGoal > 0) {
      await updateProfile({
        stats: {
          ...profile.stats,
          goal: newGoal
        }
      });
      setIsEditingGoal(false);
    }
  };

  const handleLogRun = async () => {
    const dist = parseFloat(runDistance);
    if (isNaN(dist) || dist <= 0) return;

    setIsSubmittingRun(true);
    try {
      const currentStats = profile.stats || { runs: 0, distance: 0, goal: 100, pace: '0:00' };
      const newDistance = (currentStats.distance || 0) + dist;
      const newRuns = (currentStats.runs || 0) + 1;
      
      await updateProfile({
        stats: {
          ...currentStats,
          distance: parseFloat(newDistance.toFixed(2)),
          runs: newRuns,
          pace: runPace || currentStats.pace
        }
      });
      setRunDistance("");
      setRunPace("");
      alert("Ghi nhận lượt chạy thành công!");
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmittingRun(false);
    }
  };

  const teamMembers = [
    { name: "Hiệp", distance: "9", avatar: "https://i.pravatar.cc/150?u=4", progress: 90 },
    { name: "Sam", distance: "8.5", avatar: "https://i.pravatar.cc/150?u=7", progress: 85 },
    { name: "Phu Nguyen", distance: "6.16", avatar: "https://i.pravatar.cc/150?u=9", progress: 61 },
    { name: "Quang Vũ AOB", distance: "0", avatar: "https://i.pravatar.cc/150?u=11", progress: 0 },
    { name: "Runner_2b70", distance: "0", avatar: "https://i.pravatar.cc/150?u=12", progress: 0 },
    { name: profile?.displayName || "Nghĩa Hồ", distance: (profile?.stats?.distance || 0).toString(), avatar: profile?.photoURL || "https://i.pravatar.cc/150?u=1", progress: profile?.stats?.goal ? Math.round((profile.stats.distance / profile.stats.goal) * 100) : 0 },
    { name: "Trien Chieu", distance: "0", avatar: "https://i.pravatar.cc/150?u=13", progress: 0 },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-24"
    >
      {/* Profile Header */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="px-6 pt-8 flex items-center justify-between mb-8"
      >
        <div className="flex items-center gap-4">
          <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
            <img 
              src={avatar} 
              alt={name} 
              className="w-20 h-20 rounded-full border-4 border-white shadow-lg object-cover transition-opacity group-hover:opacity-80" 
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Plus size={20} className="text-white drop-shadow-md" />
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              {isEditingName ? (
                <form onSubmit={handleNameSubmit}>
                  <input
                    autoFocus
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={() => setIsEditingName(false)}
                    className="text-2xl font-black text-[#064e3b] bg-transparent border-b-2 border-[#064e3b] outline-none w-40"
                  />
                </form>
              ) : (
                <>
                  <h1 className="text-2xl font-black text-[#064e3b]">{name}</h1>
                  <button onClick={() => setIsEditingName(true)}>
                    <Pencil size={16} className="text-gray-400 hover:text-[#064e3b] transition-colors" />
                  </button>
                </>
              )}
            </div>
            <div className="mt-1 bg-emerald-900 text-lime-400 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest inline-block">
              ĐỘI {profile?.team?.toUpperCase() || 'XANH'}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100">
            <Settings size={20} className="text-gray-400" />
          </button>
          <button 
            onClick={() => signOut()}
            className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center shadow-sm border border-red-100 text-red-600 hover:bg-red-100 transition-colors"
          >
            <LogOut size={20} />
          </button>
        </div>
      </motion.div>

      {/* Personal Progress */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mx-4 mb-6 bg-white rounded-[40px] p-8 shadow-sm border border-gray-100 relative overflow-hidden"
      >
        <div className="absolute top-1/2 right-4 -translate-y-1/2 opacity-[0.03] pointer-events-none">
          <Activity size={120} />
        </div>
        
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp size={18} className="text-[#064e3b]" />
          <h2 className="text-sm font-black text-[#064e3b] uppercase tracking-wider">TIẾN ĐỘ CÁ NHÂN</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-lime-50/50 rounded-3xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Footprints size={14} className="text-gray-400" />
              <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">SỐ LẦN CHẠY</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-black text-[#064e3b]">{profile?.stats?.runs || 0}</span>
              <span className="text-[10px] font-bold text-gray-400">lần</span>
            </div>
          </div>

          <div className="bg-lime-50/50 rounded-3xl p-4 cursor-pointer" onClick={() => setIsEditingGoal(true)}>
            <div className="flex items-center gap-2 mb-2">
              <Target size={14} className="text-gray-400" />
              <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">KẾ HOẠCH</span>
            </div>
            <div className="flex items-baseline gap-1">
              {isEditingGoal ? (
                <form onSubmit={handleGoalSubmit} className="flex items-baseline gap-1">
                  <input
                    autoFocus
                    type="number"
                    value={goalInput}
                    onChange={(e) => setGoalInput(e.target.value)}
                    onBlur={() => setIsEditingGoal(false)}
                    className="w-16 bg-transparent border-b border-[#064e3b] outline-none text-xl font-black text-[#064e3b]"
                  />
                  <span className="text-[10px] font-bold text-gray-400">km</span>
                </form>
              ) : (
                <>
                  <span className="text-xl font-black text-[#064e3b]">{profile?.stats?.goal || 120}</span>
                  <span className="text-[10px] font-bold text-gray-400">km</span>
                </>
              )}
            </div>
          </div>

          <div className="bg-lime-50/50 rounded-3xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle size={14} className="text-gray-400" />
              <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">THỰC HIỆN</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-black text-[#064e3b]">{profile?.stats?.distance || 0}</span>
              <span className="text-[10px] font-bold text-gray-400">km</span>
            </div>
          </div>

          <div className="bg-lime-50/50 rounded-3xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap size={14} className="text-gray-400" />
              <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">TỈ LỆ</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-black text-[#064e3b]">
                {profile?.stats?.goal ? Math.round((profile.stats.distance / profile.stats.goal) * 100) : 0}
              </span>
              <span className="text-[10px] font-bold text-gray-400">%</span>
            </div>
          </div>
        </div>
        
        <div className="mt-6 h-1.5 w-full bg-gray-50 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${profile?.stats?.goal ? Math.min(100, (profile.stats.distance / profile.stats.goal) * 100) : 0}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-[#064e3b] rounded-full" 
          />
        </div>
      </motion.div>

      {/* Log Run */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mx-4 mb-6 bg-white rounded-[40px] p-8 shadow-sm border border-gray-100"
      >
        <div className="flex items-center gap-2 mb-6">
          <Plus size={18} className="text-[#064e3b]" />
          <h2 className="text-sm font-black text-[#064e3b] uppercase tracking-wider">GHI NHẬN LƯỢT CHẠY</h2>
        </div>

        <div className="bg-gray-50 rounded-2xl py-3 text-center mb-4">
          <span className="text-sm font-black text-gray-700">{new Date().toLocaleDateString('vi-VN')}</span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-50 rounded-2xl p-4">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Số Km</p>
            <input 
              type="number" 
              value={runDistance}
              onChange={(e) => setRunDistance(e.target.value)}
              placeholder="0.0"
              className="w-full bg-transparent outline-none text-lg font-black text-[#064e3b]"
            />
          </div>
          <div className="bg-gray-50 rounded-2xl p-4">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Pace (ví dụ 5:30)</p>
            <input 
              type="text" 
              value={runPace}
              onChange={(e) => setRunPace(e.target.value)}
              placeholder="0:00"
              className="w-full bg-transparent outline-none text-lg font-black text-[#064e3b]"
            />
          </div>
        </div>

        <button 
          onClick={handleLogRun}
          disabled={isSubmittingRun || !runDistance}
          className="w-full bg-[#064e3b] text-lime-400 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-emerald-900/20 disabled:opacity-50"
        >
          {isSubmittingRun ? "ĐANG GỬI..." : "GỬI KẾT QUẢ"}
        </button>
      </motion.div>

      {/* Run History */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mx-4 mb-6 bg-white rounded-[40px] p-8 shadow-sm border border-gray-100 min-h-[160px] flex flex-col"
      >
        <div className="flex items-center gap-2 mb-10">
          <History size={18} className="text-gray-400" />
          <h2 className="text-sm font-black text-gray-400 uppercase tracking-wider">LỊCH SỬ CHẠY</h2>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">CHƯA CÓ LƯỢT CHẠY NÀO</p>
        </div>
      </motion.div>

      {/* Team Members */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mx-4 bg-white rounded-[40px] p-8 shadow-sm border border-gray-100"
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <Users size={18} className="text-[#064e3b]" />
            <h2 className="text-sm font-black text-[#064e3b] uppercase tracking-wider">THÀNH VIÊN ĐỘI {profile?.team?.toUpperCase() || 'XANH'}</h2>
          </div>
          <div className="bg-lime-100 text-[#064e3b] px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest">
            7 THÀNH VIÊN
          </div>
        </div>

        <div className="space-y-6">
          {teamMembers.map((member, i) => (
            <div key={i} className="flex items-center gap-4">
              <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full object-cover" />
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-gray-700">{member.name}</span>
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-xs font-black text-gray-700">{member.distance}</span>
                    <span className="text-[8px] font-bold text-gray-400 uppercase">KM</span>
                  </div>
                </div>
                <div className="h-1 bg-gray-50 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${member.progress}%` }}
                    transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                    className="h-full bg-[#064e3b] rounded-full" 
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export const LoginView = () => {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      console.error(err);
      setError('Đăng nhập Google thất bại.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setMessage(null);
    try {
      if (mode === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
      } else if (mode === 'register') {
        await createUserWithEmailAndPassword(auth, email, password);
      } else if (mode === 'forgot') {
        await sendPasswordResetEmail(auth, email);
        setMessage('Vui lòng kiểm tra email để đặt lại mật khẩu.');
      }
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/user-not-found') setError('Không tìm thấy tài khoản.');
      else if (err.code === 'auth/wrong-password') setError('Mật khẩu không chính xác.');
      else if (err.code === 'auth/email-already-in-use') setError('Email đã được sử dụng.');
      else if (err.code === 'auth/invalid-email') setError('Email không hợp lệ.');
      else if (err.code === 'auth/weak-password') setError('Mật khẩu quá yếu.');
      else setError('Đã có lỗi xảy ra. Vui lòng thử lại.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-[#f7fee7]">
      <div className="w-full max-w-sm text-center">
        {/* Logo Section - Matching the image exactly */}
        <div className="mb-8 flex justify-center">
          <div className="w-24 h-24 bg-[#064e3b] rounded-[32px] flex items-center justify-center shadow-2xl shadow-emerald-900/20">
            <Activity className="text-lime-400 w-12 h-12" />
          </div>
        </div>
        
        <h1 className="text-4xl font-black text-[#064e3b] mb-2 tracking-tighter">SADORA RUNNING</h1>
        <p className="text-gray-500 text-sm font-medium mb-10">Chinh phục giới hạn, kết nối đam mê</p>

        <div className="bg-white rounded-[48px] p-8 shadow-xl shadow-emerald-900/5 border border-gray-100 mb-8">
          {/* Mode Toggle */}
          <div className="flex gap-4 mb-8 p-1 bg-gray-50 rounded-2xl">
            <button 
              onClick={() => { setMode('login'); setError(null); setMessage(null); }}
              className={cn(
                "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                mode === 'login' ? "bg-white text-[#064e3b] shadow-sm" : "text-gray-400"
              )}
            >
              Đăng nhập
            </button>
            <button 
              onClick={() => { setMode('register'); setError(null); setMessage(null); }}
              className={cn(
                "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                mode === 'register' ? "bg-white text-[#064e3b] shadow-sm" : "text-gray-400"
              )}
            >
              Đăng ký
            </button>
          </div>

          <h2 className="text-2xl font-black text-[#064e3b] mb-6 uppercase tracking-tight">
            {mode === 'login' ? 'Chào mừng trở lại' : mode === 'register' ? 'Tạo tài khoản mới' : 'Khôi phục mật khẩu'}
          </h2>
          
          {error && (
            <div className="mb-6 p-4 bg-red-50 rounded-2xl flex items-center gap-3 text-red-600 text-[10px] font-bold uppercase tracking-wider">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          {message && (
            <div className="mb-6 p-4 bg-emerald-50 rounded-2xl flex items-center gap-3 text-emerald-600 text-[10px] font-bold uppercase tracking-wider">
              <CheckCircle size={16} />
              {message}
            </div>
          )}

          <form onSubmit={handleEmailAuth} className="space-y-4">
            {mode === 'register' && (
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="HỌ VÀ TÊN"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-gray-50 border-2 border-transparent focus:border-[#064e3b] focus:bg-white rounded-2xl py-4 pl-12 pr-4 outline-none transition-all text-sm font-bold text-[#064e3b] placeholder:text-gray-300"
                  required
                />
              </div>
            )}
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="email" 
                placeholder="EMAIL"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 border-2 border-transparent focus:border-[#064e3b] focus:bg-white rounded-2xl py-4 pl-12 pr-4 outline-none transition-all text-sm font-bold text-[#064e3b] placeholder:text-gray-300"
                required
              />
            </div>
            {mode !== 'forgot' && (
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="password" 
                  placeholder="MẬT KHẨU"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-gray-50 border-2 border-transparent focus:border-[#064e3b] focus:bg-white rounded-2xl py-4 pl-12 pr-4 outline-none transition-all text-sm font-bold text-[#064e3b] placeholder:text-gray-300"
                  required
                />
              </div>
            )}

            {mode === 'login' && (
              <div className="text-right">
                <button 
                  type="button"
                  onClick={() => setMode('forgot')}
                  className="text-[10px] font-bold text-gray-400 hover:text-[#064e3b] uppercase tracking-widest transition-colors"
                >
                  Quên mật khẩu?
                </button>
              </div>
            )}

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#064e3b] text-lime-400 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-emerald-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {isLoading ? 'Đang xử lý...' : mode === 'login' ? 'Đăng nhập ngay' : mode === 'register' ? 'Đăng ký ngay' : 'Gửi yêu cầu'}
            </button>
          </form>

          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-100"></div>
            <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Hoặc</span>
            <div className="h-px flex-1 bg-gray-100"></div>
          </div>

          <button 
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full bg-white border-2 border-gray-100 hover:border-[#064e3b] transition-all py-4 rounded-2xl flex items-center justify-center gap-3 group"
          >
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
            <span className="text-sm font-black text-gray-700 uppercase tracking-widest">
              Kết nối với Google
            </span>
          </button>

          {mode === 'forgot' && (
            <button 
              onClick={() => setMode('login')}
              className="mt-6 text-[10px] font-bold text-gray-400 hover:text-[#064e3b] uppercase tracking-widest transition-colors block w-full text-center"
            >
              Quay lại đăng nhập
            </button>
          )}

          <p className="mt-8 text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-relaxed">
            Bằng cách tiếp tục, bạn đồng ý với các điều khoản của giải chạy Sadora Running 2026.
          </p>
        </div>
      </div>
    </div>
  );
};

export const OnboardingView = () => {
  const { user, profile, updateProfile, signOut } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    displayName: profile?.displayName || '',
    email: profile?.email || '',
    goal: '',
    team: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const goals = [
    { id: '50', label: '50 KM', desc: 'Dành cho người mới bắt đầu' },
    { id: '100', label: '100 KM', desc: 'Mục tiêu thử thách bản thân' },
    { id: '150', label: '150 KM', desc: 'Chinh phục đỉnh cao Sadora' },
  ];

  const teams = [
    { id: 'Tím', name: 'ĐỘI TÍM', color: 'bg-purple-600', lightColor: 'bg-purple-50' },
    { id: 'Đỏ', name: 'ĐỘI ĐỎ', color: 'bg-red-600', lightColor: 'bg-red-50' },
    { id: 'Xanh', name: 'ĐỘI XANH', color: 'bg-emerald-600', lightColor: 'bg-emerald-50' },
  ];

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else handleSubmit();
  };

  const handleSubmit = async () => {
    if (!formData.goal || !formData.team || !formData.displayName) return;
    setIsSubmitting(true);
    try {
      await updateProfile({
        ...formData,
        onboarded: true,
        stats: {
          runs: 0,
          distance: 0,
          goal: parseInt(formData.goal),
          pace: '0:00'
        }
      });
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7fee7] px-6 py-12 flex flex-col relative">
      <button 
        onClick={() => signOut()}
        className="absolute top-6 right-6 text-gray-400 hover:text-red-600 transition-colors flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest"
      >
        <LogOut size={16} />
        Đăng xuất
      </button>
      <div className="flex-1 max-w-sm mx-auto w-full">
        {/* Progress Dots */}
        <div className="flex justify-center gap-2 mb-12">
          {[1, 2, 3].map((i) => (
            <div 
              key={i} 
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                step === i ? "w-8 bg-[#064e3b]" : "w-1.5 bg-gray-200"
              )} 
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <h2 className="text-3xl font-black text-[#064e3b] mb-2 uppercase">Xác nhận thông tin</h2>
              <p className="text-gray-500 text-sm font-medium mb-8">Kiểm tra thông tin đăng ký của bạn</p>
              
              <div className="space-y-4">
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">Họ và Tên</label>
                  <input 
                    type="text" 
                    value={formData.displayName}
                    onChange={(e) => setFormData({...formData, displayName: e.target.value})}
                    className="w-full text-lg font-black text-[#064e3b] bg-transparent outline-none border-b-2 border-gray-50 focus:border-[#064e3b] transition-colors pb-2"
                    placeholder="Nhập họ tên của bạn"
                  />
                </div>
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Email đăng ký</label>
                    <div className={cn(
                      "flex items-center gap-1 text-[8px] font-bold uppercase",
                      user?.emailVerified ? "text-emerald-500" : "text-amber-500"
                    )}>
                      {user?.emailVerified ? (
                        <><ShieldCheck size={10} /> Đã xác thực</>
                      ) : (
                        <><AlertCircle size={10} /> Chưa xác thực</>
                      )}
                    </div>
                  </div>
                  <input 
                    type="email" 
                    value={formData.email}
                    disabled
                    className="w-full text-lg font-black text-gray-400 bg-transparent outline-none border-b-2 border-gray-50 pb-2"
                  />
                  {!user?.emailVerified && (
                    <button 
                      onClick={async () => {
                        try {
                          await sendEmailVerification(user!);
                          alert("Đã gửi email xác thực. Vui lòng kiểm tra hộp thư của bạn.");
                        } catch (err) {
                          console.error(err);
                          alert("Không thể gửi email xác thực lúc này.");
                        }
                      }}
                      className="mt-4 text-[10px] font-bold text-[#064e3b] uppercase tracking-widest underline decoration-lime-400 underline-offset-4"
                    >
                      Gửi lại email xác thực
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <h2 className="text-3xl font-black text-[#064e3b] mb-2 uppercase">Chọn mục tiêu</h2>
              <p className="text-gray-500 text-sm font-medium mb-8">Bạn dự định sẽ hoàn thành bao nhiêu KM?</p>
              
              <div className="space-y-4">
                {goals.map((goal) => (
                  <button
                    key={goal.id}
                    onClick={() => setFormData({...formData, goal: goal.id})}
                    className={cn(
                      "w-full text-left p-6 rounded-[32px] border-2 transition-all duration-300",
                      formData.goal === goal.id 
                        ? "bg-[#064e3b] border-[#064e3b] shadow-lg shadow-emerald-900/20" 
                        : "bg-white border-gray-100 hover:border-gray-200"
                    )}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className={cn("text-xl font-black mb-1", formData.goal === goal.id ? "text-lime-400" : "text-[#064e3b]")}>
                          {goal.label}
                        </h3>
                        <p className={cn("text-xs font-medium", formData.goal === goal.id ? "text-emerald-100" : "text-gray-400")}>
                          {goal.desc}
                        </p>
                      </div>
                      {formData.goal === goal.id && <CheckCircle className="text-lime-400" size={24} />}
                    </div>
                  </button>
                ))}

                <div className={cn(
                  "w-full p-6 rounded-[32px] border-2 transition-all duration-300",
                  !goals.find(g => g.id === formData.goal) && formData.goal !== ''
                    ? "bg-[#064e3b] border-[#064e3b] shadow-lg shadow-emerald-900/20" 
                    : "bg-white border-gray-100 hover:border-gray-200"
                )}>
                  <label className={cn("text-[10px] font-bold uppercase tracking-widest mb-2 block", !goals.find(g => g.id === formData.goal) && formData.goal !== '' ? "text-emerald-100" : "text-gray-400")}>Mục tiêu khác (KM)</label>
                  <input 
                    type="number" 
                    placeholder="Nhập số KM mong muốn"
                    value={goals.find(g => g.id === formData.goal) ? '' : formData.goal}
                    onChange={(e) => setFormData({...formData, goal: e.target.value})}
                    className={cn(
                      "w-full text-xl font-black bg-transparent outline-none border-b-2 pb-2 transition-colors",
                      !goals.find(g => g.id === formData.goal) && formData.goal !== ''
                        ? "text-lime-400 border-white/20 focus:border-lime-400" 
                        : "text-[#064e3b] border-gray-50 focus:border-[#064e3b]"
                    )}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <h2 className="text-3xl font-black text-[#064e3b] mb-2 uppercase">Chọn đội nhóm</h2>
              <p className="text-gray-500 text-sm font-medium mb-8">Bạn sẽ chiến đấu cùng đội nào?</p>
              
              <div className="space-y-4">
                {teams.map((team) => (
                  <button
                    key={team.id}
                    onClick={() => setFormData({...formData, team: team.id})}
                    className={cn(
                      "w-full text-left p-6 rounded-[32px] border-2 transition-all duration-300",
                      formData.team === team.id 
                        ? `${team.color} border-transparent shadow-lg` 
                        : "bg-white border-gray-100 hover:border-gray-200"
                    )}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4">
                        <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", formData.team === team.id ? "bg-white/20" : team.lightColor)}>
                          <Users className={formData.team === team.id ? "text-white" : team.color.replace('bg-', 'text-')} size={24} />
                        </div>
                        <h3 className={cn("text-xl font-black", formData.team === team.id ? "text-white" : "text-[#064e3b]")}>
                          {team.name}
                        </h3>
                      </div>
                      {formData.team === team.id && <CheckCircle className="text-white" size={24} />}
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-8 p-6 bg-amber-50 rounded-[32px] border border-amber-100 flex gap-4">
                <AlertCircle className="text-amber-600 shrink-0" size={24} />
                <p className="text-amber-800 text-[11px] font-bold uppercase tracking-wider leading-relaxed">
                  Lưu ý: Mục tiêu và Đội sẽ không được thay đổi sau khi chọn. Hãy chọn thật kỹ nhé!
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="max-w-sm mx-auto w-full mt-8 flex gap-3">
        {step > 1 && (
          <button
            onClick={() => setStep(step - 1)}
            disabled={isSubmitting}
            className="flex-1 bg-white text-[#064e3b] py-5 rounded-[24px] font-black text-sm uppercase tracking-widest border-2 border-gray-100 hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
          >
            <ChevronLeft size={20} />
            Quay lại
          </button>
        )}
        <button
          onClick={handleNext}
          disabled={isSubmitting || (step === 1 && !formData.displayName) || (step === 2 && !formData.goal) || (step === 3 && !formData.team)}
          className={cn(
            "bg-[#064e3b] text-lime-400 py-5 rounded-[24px] font-black text-sm uppercase tracking-widest shadow-xl shadow-emerald-900/20 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transition-all",
            step > 1 ? "flex-[2]" : "w-full"
          )}
        >
          {isSubmitting ? 'ĐANG KHỞI TẠO...' : step === 3 ? 'BẮT ĐẦU NGAY' : 'TIẾP TỤC'}
          {step < 3 && !isSubmitting && <ArrowRight size={20} />}
        </button>
      </div>
    </div>
  );
};

export const BottomNav = ({ active, setActive }: { active: string, setActive: (tab: string) => void }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-gray-100 px-8 py-4 flex justify-between items-center z-50">
      <button 
        onClick={() => setActive('home')}
        className={cn("flex flex-col items-center gap-1 transition-colors", active === 'home' ? "text-[#064e3b]" : "text-gray-300")}
      >
        <Home size={24} />
        <span className="text-[8px] font-bold uppercase tracking-widest">TRANG CHỦ</span>
      </button>
      <button 
        onClick={() => setActive('teams')}
        className={cn("flex flex-col items-center gap-1 transition-colors", active === 'teams' ? "text-[#064e3b]" : "text-gray-300")}
      >
        <Users size={24} />
        <span className="text-[8px] font-bold uppercase tracking-widest">ĐỘI NHÓM</span>
      </button>
      <button 
        onClick={() => setActive('profile')}
        className={cn("flex flex-col items-center gap-1 transition-colors", active === 'profile' ? "text-[#064e3b]" : "text-gray-300")}
      >
        <UserIcon size={24} />
        <span className="text-[8px] font-bold uppercase tracking-widest">CÁ NHÂN</span>
      </button>
    </nav>
  );
};
