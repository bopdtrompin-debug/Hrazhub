import { LayoutDashboard, BarChart3, Users, Settings, Activity, ArrowUpRight } from 'lucide-react';

interface DashboardProps {
  user: { email: string };
}

export function Dashboard({ user }: DashboardProps) {
  const stats = [
    { label: 'Total Projects', value: '12', icon: LayoutDashboard, color: 'text-blue-400' },
    { label: 'Active Sessions', value: '2,481', icon: Activity, color: 'text-green-400' },
    { label: 'Team Members', value: '8', icon: Users, color: 'text-purple-400' },
    { label: 'Cloud Usage', value: '74%', icon: BarChart3, color: 'text-orange-400' },
  ];

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user.email.split('@')[0]}!</h1>
          <p className="text-slate-400">Here's what's happening with your workspace today.</p>
        </div>
        <button className="bg-white text-slate-950 px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-200 transition-colors">
          <Settings size={18} />
          Workspace Settings
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl bg-slate-800 ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <span className="text-green-400 text-sm font-medium flex items-center gap-1">
                +12% <ArrowUpRight size={14} />
              </span>
            </div>
            <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-8">
          <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {[1, 2, 3, 4].map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-slate-400">
                  {i + 1}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">New deployment successful</p>
                  <p className="text-xs text-slate-500">2 hours ago in Production</p>
                </div>
                <div className="text-xs px-2 py-1 rounded bg-slate-800 text-slate-400">
                  v2.0.4
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-cyan-600 to-blue-700 rounded-3xl p-8 text-white relative overflow-hidden group">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-2">Upgrade to Pro</h3>
            <p className="text-cyan-100 mb-8">Unlock advanced analytics and unlimited team members.</p>
            <button className="w-full bg-white text-blue-700 font-bold py-3 rounded-xl hover:bg-slate-100 transition-colors shadow-lg">
              View Plans
            </button>
          </div>
          <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
        </div>
      </div>
    </div>
  );
}
