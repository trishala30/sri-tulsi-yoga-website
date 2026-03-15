import { Clock, Users } from "lucide-react"

/**
 * Admin - Class Management Page
 * 
 * Displays all yoga classes with management capabilities.
 * In production, this would support CRUD operations via Supabase.
 */

const classes = [
  {
    id: 1,
    name: "Hatha Yoga",
    instructor: "Dr. Meena Sharma",
    schedule: "Mon, Wed, Fri - 6:00 AM",
    duration: "60 min",
    capacity: 30,
    enrolled: 24,
    status: "Active",
  },
  {
    id: 2,
    name: "Prenatal Yoga",
    instructor: "Ananya Gupta",
    schedule: "Tue, Thu - 10:00 AM",
    duration: "45 min",
    capacity: 15,
    enrolled: 12,
    status: "Active",
  },
  {
    id: 3,
    name: "Postnatal Yoga",
    instructor: "Ananya Gupta",
    schedule: "Mon, Wed - 11:00 AM",
    duration: "45 min",
    capacity: 15,
    enrolled: 8,
    status: "Active",
  },
  {
    id: 4,
    name: "Therapy Yoga",
    instructor: "Dr. Meena Sharma",
    schedule: "Daily - 7:00 AM",
    duration: "60 min",
    capacity: 20,
    enrolled: 18,
    status: "Active",
  },
  {
    id: 5,
    name: "Power Yoga",
    instructor: "Rahul Verma",
    schedule: "Tue, Thu, Sat - 5:30 PM",
    duration: "75 min",
    capacity: 25,
    enrolled: 22,
    status: "Active",
  },
  {
    id: 6,
    name: "Meditation & Breathwork",
    instructor: "Dr. Meena Sharma",
    schedule: "Sat, Sun - 7:00 AM",
    duration: "30 min",
    capacity: 40,
    enrolled: 35,
    status: "Active",
  },
]

export default function ClassManagementPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Class Management
          </h2>
          <p className="text-sm text-muted-foreground">
            Manage all yoga classes and schedules
          </p>
        </div>
        <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
          {classes.length} classes
        </span>
      </div>

      {/* Class Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {classes.map((cls) => (
          <div
            key={cls.id}
            className="rounded-2xl border border-border bg-card p-5"
          >
            <div className="mb-3 flex items-start justify-between">
              <div>
                <h3 className="font-serif text-lg font-bold text-foreground">
                  {cls.name}
                </h3>
                <p className="text-xs text-muted-foreground">
                  by {cls.instructor}
                </p>
              </div>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                {cls.status}
              </span>
            </div>

            <div className="mb-4 flex flex-col gap-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5" />
                <span>{cls.schedule}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5" />
                <span>{cls.duration} per session</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-3.5 w-3.5" />
                <span>
                  {cls.enrolled}/{cls.capacity} enrolled
                </span>
              </div>
            </div>

            {/* Capacity bar */}
            <div className="h-2 overflow-hidden rounded-full bg-primary/10">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{
                  width: `${(cls.enrolled / cls.capacity) * 100}%`,
                }}
              />
            </div>
            <p className="mt-1 text-right text-xs text-muted-foreground">
              {Math.round((cls.enrolled / cls.capacity) * 100)}% full
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
