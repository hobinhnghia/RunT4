import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User as UserIcon, Activity } from 'lucide-react';
import { AuthProvider } from './contexts/AuthContext';
import { 
  Header, 
  CountdownCard, 
  ProgressCard, 
  StatsGrid, 
  LeaderboardList, 
  BottomNav,
  TeamsView,
  ProfileView,
  LoginView,
  OnboardingView
} from './components/Layout';
import { useAuth } from './contexts/AuthContext';

const App: React.FC = () => {
  const { user, profile, loading } = useAuth();
  const [activeTab, setActiveTab] = React.useState('home');

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f7fee7] flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-16 h-16 bg-[#064e3b] rounded-2xl flex items-center justify-center mb-4">
            <Activity className="text-lime-400 w-8 h-8" />
          </div>
          <p className="text-[#064e3b] font-black text-xs uppercase tracking-widest">Đang tải...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginView />;
  }

  if (profile && !profile.onboarded) {
    return <OnboardingView />;
  }

  return (
    <div className="min-h-screen bg-[#f7fee7] font-sans pb-10">
      <Header />
      
      <main className="max-w-md mx-auto overflow-hidden">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <CountdownCard />
              <ProgressCard />
              <StatsGrid />
              <LeaderboardList />
            </motion.div>
          )}
          {activeTab === 'teams' && (
            <motion.div
              key="teams"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <TeamsView />
            </motion.div>
          )}
          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ProfileView />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <BottomNav active={activeTab} setActive={setActiveTab} />
    </div>
  );
};

export default App;
