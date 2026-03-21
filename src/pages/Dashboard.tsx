import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Eye, MousePointerClick, Send, Calendar, TrendingUp, ArrowLeft, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { getAnalytics } from "@/hooks/use-analytics";
import { Card } from "@/components/ui/card";
import { getWeekMoods } from "@/hooks/use-mood";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(getAnalytics());
  const weekMoods = getWeekMoods();

  useEffect(() => {
    setAnalytics(getAnalytics());
  }, []);

  const uniqueDays = analytics.visitDates.length;
  const topSections = Object.entries(analytics.sectionViews)
    .sort(([, a], [, b]) => b - a);
  const totalSectionViews = topSections.reduce((sum, [, v]) => sum + v, 0);

  const statCards = [
    { label: "Total Page Views", value: analytics.pageViews, icon: Eye, color: "bg-sage/15 text-sage-dark" },
    { label: "Section Interactions", value: totalSectionViews, icon: MousePointerClick, color: "bg-blue-100 text-blue-700" },
    { label: "Contact Submissions", value: analytics.contactSubmissions, icon: Send, color: "bg-amber-100 text-amber-700" },
    { label: "Unique Days Visited", value: uniqueDays, icon: Calendar, color: "bg-purple-100 text-purple-700" },
  ];

  const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const moodChartData = weekMoods.map((entry, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return {
      day: dayLabels[d.getDay()],
      mood: entry?.mood || 0,
      emoji: entry?.emoji || "",
      label: entry?.label || "No data",
    };
  });

  const moodEmojiMap: Record<number, string> = { 1: "😢", 2: "😟", 3: "😐", 4: "🙂", 5: "😊" };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to site
          </Link>
          <div className="flex items-center gap-2 ml-auto">
            <BarChart3 className="w-5 h-5 text-sage-dark" />
            <h1 className="text-lg font-serif font-semibold text-foreground">Metrics Dashboard</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-serif font-semibold text-foreground mb-2">Website Performance</h2>
          <p className="text-muted-foreground mb-8">Track how visitors interact with your mental health resources.</p>
        </motion.div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {statCards.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Card className="p-6 bg-card border-border hover:shadow-md transition-shadow">
                <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center mb-4`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <p className="text-3xl font-serif font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Mood History Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-12"
        >
          <Card className="p-6 bg-card border-border">
            <div className="flex items-center gap-2 mb-6">
              <Heart className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-serif font-semibold text-foreground">Weekly Mood History</h3>
            </div>
            {weekMoods.some((m) => m !== null) ? (
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={moodChartData}>
                  <defs>
                    <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(152, 28%, 48%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(152, 28%, 48%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(150, 10%, 45%)" />
                  <YAxis
                    domain={[0, 5]}
                    ticks={[1, 2, 3, 4, 5]}
                    tickFormatter={(v) => moodEmojiMap[v] || ""}
                    tick={{ fontSize: 16 }}
                    width={40}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload?.[0]) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-card border border-border rounded-lg p-3 shadow-md">
                            <p className="text-sm font-medium text-foreground">{data.day}</p>
                            <p className="text-lg">{data.emoji} {data.label}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="mood"
                    stroke="hsl(152, 28%, 48%)"
                    strokeWidth={2}
                    fill="url(#moodGradient)"
                    connectNulls={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground text-sm text-center py-8">
                No mood data yet. Use the check-in on the main page to start tracking! 💚
              </p>
            )}
          </Card>
        </motion.div>

        {/* Section Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="p-6 bg-card border-border">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-sage-dark" />
              <h3 className="text-lg font-serif font-semibold text-foreground">Section Engagement</h3>
            </div>
            {topSections.length > 0 ? (
              <div className="space-y-4">
                {topSections.map(([section, views]) => {
                  const max = topSections[0]?.[1] || 1;
                  const pct = Math.round((views / max) * 100);
                  return (
                    <div key={section}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-foreground font-medium capitalize">{section}</span>
                        <span className="text-muted-foreground">{views} views</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-sage rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.8, delay: 0.5 }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">No section data yet. Visit the main site to start tracking.</p>
            )}
          </Card>
        </motion.div>

        <p className="text-xs text-muted-foreground text-center mt-8">
          Data is stored locally in your browser. Connect a database for persistent analytics.
        </p>
      </main>
    </div>
  );
};

export default Dashboard;
