import { useEffect, useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { Flame, Trophy, Target, BookOpen, Clock } from 'lucide-react';
import { CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, XAxis, YAxis } from 'recharts';
import axios from 'axios';

const data = [
  { name: 'Mon', score: 40 },
  { name: 'Tue', score: 30 },
  { name: 'Wed', score: 60 },
  { name: 'Thu', score: 50 },
  { name: 'Fri', score: 80 },
  { name: 'Sat', score: 70 },
  { name: 'Sun', score: 90 },
];

const Dashboard = () => {
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const [stats, setStats] = useState({ xp: user?.xp || 0, streak: user?.streak || 0, progress: [] });

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/user/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(res.data);
      } catch (error) {
        console.error("Failed to fetch dashboard data");
      }
    };
    fetchDashboard();
  }, [token]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
          <p className="text-foreground/60 mt-1">Ready to continue your learning journey?</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-orange-500/10 text-orange-500 px-4 py-2 rounded-2xl flex items-center gap-2 border border-orange-500/20">
            <Flame size={20} className="fill-orange-500" />
            <span className="font-bold">{stats.streak} Day Streak</span>
          </div>
          <div className="bg-primary/10 text-primary px-4 py-2 rounded-2xl flex items-center gap-2 border border-primary/20">
            <Trophy size={20} />
            <span className="font-bold">{stats.xp} XP</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-2 bg-card border border-border rounded-3xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Target className="text-primary" size={20} />
              Learning Progress
            </h2>
            <select className="bg-secondary border border-border text-sm rounded-lg px-3 py-1 focus:outline-none">
              <option>This Week</option>
              <option>This Month</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--foreground)/0.6)' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--foreground)/0.6)' }} dx={-10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Area type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Recommended Next</h2>
            <div className="space-y-4">
              <div className="group cursor-pointer p-4 rounded-2xl bg-secondary/50 border border-transparent hover:border-primary/30 transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-500 flex items-center justify-center">
                    <BookOpen size={20} />
                  </div>
                  <div>
                    <h3 className="font-medium group-hover:text-primary transition-colors">Data Structures</h3>
                    <p className="text-xs text-foreground/50">Based on recent weakness</p>
                  </div>
                </div>
                <div className="w-full bg-border h-2 rounded-full mt-3 overflow-hidden">
                  <div className="bg-blue-500 h-full rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>

              <div className="group cursor-pointer p-4 rounded-2xl bg-secondary/50 border border-transparent hover:border-primary/30 transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-500 flex items-center justify-center">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h3 className="font-medium group-hover:text-primary transition-colors">Machine Learning</h3>
                    <p className="text-xs text-foreground/50">Continue where you left off</p>
                  </div>
                </div>
                <div className="w-full bg-border h-2 rounded-full mt-3 overflow-hidden">
                  <div className="bg-purple-500 h-full rounded-full" style={{ width: '78%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
