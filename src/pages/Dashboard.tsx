import { AGE_ELIGIBILITY_NOTICE } from "@/components/StudentSafetyNotice";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  BarChart3, Eye, MousePointerClick, Send, Calendar, TrendingUp,
  ArrowLeft, Heart, BookOpen, Flame, Star, Bookmark, X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { getAnalytics } from "@/hooks/use-analytics";
import { Card } from "@/components/ui/card";
import { getMoodEntries, type MoodEntry } from "@/hooks/use-mood";
import { useSavedResources } from "@/hooks/use-saved-resources";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import GSCPerformancePanel from "@/components/GSCPerformancePanel";
import { StoryModerationPanel } from "@/components/StoryModerationPanel";
import { moodSeries, monthlySummary, type MoodRange } from "@/lib/mood-history";
import { getJournalEntries, localDay } from "@/lib/wellness-storage";
import { WellnessDataControls } from "@/components/WellnessDataControls";
import { Button } from "@/components/ui/button";

function getStreaks() {
  const moodEntries = getMoodEntries();
  const journalEntries = getJournalEntries();

  // Combine all activity dates
  const allDates = new Set<string>();
  moodEntries.forEach((e) => allDates.add(e.date));
  journalEntries.forEach((e) => allDates.add(e.date));

  const sorted = Array.from(allDates).sort().reverse();
  if (sorted.length === 0) return { current: 0, longest: 0, totalDays: 0 };

  // Current streak
  let current = 0;
  const today = new Date();
  const check = new Date(today);
  for (let i = 0; i < 365; i++) {
    const key = localDay(check);
    if (allDates.has(key)) {
      current++;
      check.setDate(check.getDate() - 1);
    } else if (i === 0) {
      // Today not logged yet, check from yesterday
      check.setDate(check.getDate() - 1);
      continue;
    } else {
      break;
    }
  }

  // Longest streak
  let longest = 0;
  let run = 0;
  let prev: Date | null = null;
  for (const d of sorted) {
    const cur = new Date(d + "T12:00:00");
    if (prev) {
      const diff = Math.round((prev.getTime() - cur.getTime()) / 86400000);
      if (diff === 1) {
        run++;
      } else {
        longest = Math.max(longest, run);
        run = 1;
      }
    } else {
      run = 1;
    }
    prev = cur;
  }
  longest = Math.max(longest, run);

  return { current, longest, totalDays: allDates.size };
}

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(getAnalytics());
  const [range, setRange] = useState<MoodRange>(7);
  const [journalQuery, setJournalQuery] = useState("");
  const allMoods = getMoodEntries();
  const series = moodSeries(allMoods, range);
  const weekMoods = series.map((p) => (p.mood === null ? null : p));
  const journalEntries = getJournalEntries();
  const { saved: savedResources, toggle: toggleSave } = useSavedResources();
  const streaks = getStreaks();

  useEffect(() => {
    setAnalytics(getAnalytics());
  }, []);

  const uniqueDays = analytics.visitDates.length;
  const topSections = Object.entries(analytics.sectionViews)
    .sort(([, a], [, b]) => b - a);
  const totalSectionViews = topSections.reduce((sum, [, v]) => sum + v, 0);

  const statCards = [
    { label: "Total Page Views", value: analytics.pageViews, icon: Eye, color: "bg-sage/15 text-sage-dark" },
    { label: "Section Interactions", value: totalSectionViews, icon: MousePointerClick, color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300" },
    { label: "Contact Submissions", value: analytics.contactSubmissions, icon: Send, color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300" },
    { label: "Unique Days Visited", value: uniqueDays, icon: Calendar, color: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300" },
  ];

  const moodChartData = series.map((p) => {
    const entry = allMoods.find((m) => m.date === p.date);
    return {
      day: new Date(p.date + "T12:00:00").toLocaleDateString("en-US", range === 7 ? { weekday: "short" } : { month: "short", day: "numeric" }),
      mood: p.mood,
      emoji: entry?.emoji || "",
      label: entry?.label || "No check-in",
    };
  });
  const months = monthlySummary(allMoods, journalEntries.map((j) => j.date));

  const moodEmojiMap: Record<number, string> = { 1: "😢", 2: "😟", 3: "😐", 4: "🙂", 5: "😊" };

  // Recent journal entries (last 5)
  const recentJournals = [...journalEntries]
    .sort((a, b) => b.timestamp - a.timestamp)
    .filter((j) => j.text.toLowerCase().includes(journalQuery.trim().toLowerCase()));

  const formatDate = (d: string) =>
    new Date(d + "T12:00:00").toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Dashboard — MindfulU</title>
        <meta name="description" content="Track your wellness journey: mood trends, streaks, journal entries, and saved resources." />
        <link rel="canonical" href="https://mindfulu-app.lovable.app/dashboard" />
        <meta property="og:title" content="Dashboard — MindfulU" />
        <meta property="og:description" content="Your personal wellness dashboard with mood trends, streaks, and saved content." />
        <meta property="og:url" content="https://mindfulu-app.lovable.app/dashboard" />
      </Helmet>
      <header className="standalone-header border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex flex-wrap items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to site
          </Link>
          <div className="flex items-center gap-2 ml-auto">
            <BarChart3 className="w-5 h-5 text-primary" />
            <h1 className="text-lg font-serif font-semibold text-foreground">Wellness Dashboard</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 sm:py-12 max-w-5xl">
        <p className="text-xs text-muted-foreground mb-4">{AGE_ELIGIBILITY_NOTICE}</p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-foreground mb-2">Your Wellness Overview</h2>
          <p className="text-muted-foreground mb-8">Track your mental wellness journey — moods, journal entries, and streaks.</p>
        </motion.div>

        {/* Wellness Streaks */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-12">
          {[
            { label: "Current Streak", value: `${streaks.current} day${streaks.current !== 1 ? "s" : ""}`, icon: Flame, color: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-300" },
            { label: "Longest Streak", value: `${streaks.longest} day${streaks.longest !== 1 ? "s" : ""}`, icon: Star, color: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-300" },
            { label: "Total Active Days", value: streaks.totalDays, icon: Calendar, color: "bg-primary/15 text-primary" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Card className="p-6 bg-card border-border hover:shadow-md transition-shadow">
                <div className={`w-10 h-10 rounded-lg ${s.color} flex items-center justify-center mb-4`}>
                  <s.icon className="w-5 h-5" />
                </div>
                <p className="text-3xl font-serif font-bold text-foreground">{s.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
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
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <Heart className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-serif font-semibold text-foreground">Mood History</h3>
              <div className="ml-auto flex gap-1" role="group" aria-label="Mood history range">
                {([7, 30, 90, "all"] as MoodRange[]).map((r) => (
                  <Button size="sm" variant={range === r ? "default" : "outline"}
                    key={String(r)}
                    onClick={() => setRange(r)}
                    aria-pressed={range === r}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium border ${range === r ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:text-foreground"}`}
                  >
                    {r === "all" ? "All time" : `${r} days`}
                  </Button>
                ))}
              </div>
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
                    connectNulls={range !== 7}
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

        {months.length > 0 && (
          <Card className="p-6 bg-card border-border mb-12">
            <h3 className="text-lg font-serif font-semibold text-foreground mb-4">Monthly Summary</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {months.map((m) => (
                <div key={m.month} className="rounded-lg border border-border p-4">
                  <p className="font-medium text-foreground">{new Date(m.month + "-15T12:00:00").toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
                  <p className="text-sm text-muted-foreground mt-1">Average mood: {m.averageMood ?? "—"}{m.averageMood ? ` ${moodEmojiMap[Math.round(m.averageMood)]}` : ""}</p>
                  <p className="text-sm text-muted-foreground">Check-ins: {m.checkIns} · Journal entries: {m.journals}</p>
                </div>
              ))}
            </div>
          </Card>
        )}

        <StoryModerationPanel />

        {/* Two-column: Journal + Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* Recent Journal Entries */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="p-6 bg-card border-border h-full">
              <div className="flex items-center gap-2 mb-6">
                <BookOpen className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-serif font-semibold text-foreground">Journal Entries</h3>
                <span className="ml-auto text-xs text-muted-foreground">{journalEntries.length} total</span>
              </div>
              {journalEntries.length > 0 && (
                <input
                  type="search"
                  value={journalQuery}
                  onChange={(e) => setJournalQuery(e.target.value)}
                  placeholder="Search your journal…"
                  aria-label="Search journal entries"
                  className="w-full mb-4 rounded-md border border-input bg-background px-3 py-2 text-sm"
                />
              )}
              {recentJournals.length > 0 ? (
                <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
                  {recentJournals.map((entry) => (
                    <div key={entry.timestamp} className="border-l-2 border-primary/30 pl-4">
                      <p className="text-xs font-medium text-muted-foreground mb-1">
                        {formatDate(entry.date)}
                      </p>
                      <p className="text-sm text-foreground line-clamp-2">
                        {entry.text}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-sm text-center py-8">
                  No journal entries yet. Start writing on the main page! ✍️
                </p>
              )}
            </Card>
          </motion.div>

          {/* Section Engagement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Card className="p-6 bg-card border-border h-full">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-5 h-5 text-primary" />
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
                            className="h-full bg-primary rounded-full"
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
        </div>

        {/* Saved Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="mb-12"
        >
          <Card className="p-6 bg-card border-border">
            <div className="flex items-center gap-2 mb-6">
              <Bookmark className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-serif font-semibold text-foreground">Saved Resources</h3>
              {savedResources.length > 0 && (
                <Link to="/saved" className="ml-auto text-xs text-primary hover:underline font-medium">
                  View all →
                </Link>
              )}
            </div>
            {savedResources.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {savedResources
                  .slice().sort((a, b) => b.savedAt - a.savedAt)
                  .map((r) => (
                    <div
                      key={r.name}
                      className="flex items-center gap-3 p-3 rounded-lg bg-background hover:bg-sage/5 border border-border/50 hover:border-sage/30 transition-all group"
                    >
                      <Bookmark className="w-4 h-4 fill-primary text-primary flex-shrink-0" />
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-w-0 flex-1"
                      >
                        <p className="text-sm font-medium text-foreground group-hover:text-sage-dark transition-colors truncate">
                          {r.name}
                        </p>
                        <p className="text-xs text-muted-foreground">{r.category}</p>
                      </a>
                      <button
                        type="button"
                        onClick={() => toggleSave(r.name, r.url, r.category)}
                        className="p-1 rounded-md hover:bg-destructive/10 transition-colors flex-shrink-0"
                        title="Remove from saved"
                      >
                        <X className="w-4 h-4 text-muted-foreground hover:text-destructive transition-colors" />
                      </button>
                    </div>
                  ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm text-center py-8">
                No saved resources yet. Bookmark resources on the main page to see them here! 🔖
              </p>
            )}
          </Card>
        </motion.div>


        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mb-8"
        >
          <h3 className="text-xl font-serif font-semibold text-foreground mb-4">Site Analytics</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {statCards.map((stat, i) => (
              <Card key={stat.label} className="p-4 bg-card border-border">
                <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center mb-3`}>
                  <stat.icon className="w-4 h-4" />
                </div>
                <p className="text-2xl font-serif font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              </Card>
            ))}
          </div>
        </motion.div>

        <GSCPerformancePanel />

        <WellnessDataControls />
        <p className="text-xs text-muted-foreground text-center mt-8">
          Wellness data is stored in this browser, not uploaded by MindfulU — but it is not encrypted, and anyone using this browser profile may be able to see it. Search performance is fetched from Google Search Console through an owner-only connection.
        </p>
      </main>
    </div>
  );
};

export default Dashboard;
