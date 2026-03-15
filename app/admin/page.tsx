import {
  ClipboardList,
  MessageSquare,
  Users,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react"

/**
 * Admin Dashboard Overview Page
 * 
 * Displays summary cards with key metrics and recent activity.
 * In production, these would be fetched from the database.
 */

// Mock data for the dashboard (replace with Supabase queries in production)
const stats = [
  {
    label: "Total Therapy Requests",
    value: "142",
    change: "+12%",
    icon: ClipboardList,
  },
  {
    label: "Contact Messages",
    value: "89",
    change: "+8%",
    icon: MessageSquare,
  },
  {
    label: "Active Students",
    value: "534",
    change: "+23%",
    icon: Users,
  },
  {
    label: "Classes This Week",
    value: "18",
    change: "+5%",
    icon: TrendingUp,
  },
]

const recentRequests = [
  { name: "Priya Sharma", condition: "Back Pain", level: "Beginner", date: "2 hours ago" },
  { name: "Rahul Gupta", condition: "Stress", level: "Intermediate", date: "5 hours ago" },
  { name: "Anita Verma", condition: "PCOS", level: "Beginner", date: "1 day ago" },
  { name: "Vikram Patel", condition: "Anxiety", level: "Advanced", date: "1 day ago" },
  { name: "Meera Joshi", condition: "Pregnancy", level: "Beginner", date: "2 days ago" },
]

const recentMessages = [
  { name: "Sanjay Kumar", message: "I would like to know about prenatal classes...", date: "3 hours ago" },
  { name: "Divya Singh", message: "Can I book a private therapy session?", date: "6 hours ago" },
  { name: "Amit Raj", message: "What are the timings for Hatha Yoga?", date: "1 day ago" },
]

export default function AdminDashboard() {
  return (
    <div className="flex flex-col gap-8">
      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-card p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <span className="flex items-center gap-1 text-xs font-medium text-primary">
                {stat.change}
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
            <p className="mt-4 text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Recent Therapy Requests */}
        <div className="rounded-2xl border border-border bg-card p-6">
          <h3 className="mb-4 font-serif text-lg font-bold text-foreground">
            Recent Therapy Requests
          </h3>
          <div className="flex flex-col gap-3">
            {recentRequests.map((req, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-xl bg-background p-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {req.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {req.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {req.condition} &middot; {req.level}
                    </p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{req.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Contact Messages */}
        <div className="rounded-2xl border border-border bg-card p-6">
          <h3 className="mb-4 font-serif text-lg font-bold text-foreground">
            Recent Messages
          </h3>
          <div className="flex flex-col gap-3">
            {recentMessages.map((msg, i) => (
              <div
                key={i}
                className="flex flex-col gap-1 rounded-xl bg-background p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-foreground">
                    {msg.name}
                  </p>
                  <span className="text-xs text-muted-foreground">
                    {msg.date}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-1">
                  {msg.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
