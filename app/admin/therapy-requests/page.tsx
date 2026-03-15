/**
 * Admin - Therapy Requests Page
 * 
 * Displays all therapy assessment submissions in a table format.
 * In production, this data would be fetched from Supabase.
 */

const therapyRequests = [
  { id: 1, name: "Priya Sharma", age: 28, gender: "Female", condition: "Back Pain", level: "Beginner", date: "2026-02-14" },
  { id: 2, name: "Rahul Gupta", age: 35, gender: "Male", condition: "Stress", level: "Intermediate", date: "2026-02-14" },
  { id: 3, name: "Anita Verma", age: 30, gender: "Female", condition: "PCOS", level: "Beginner", date: "2026-02-13" },
  { id: 4, name: "Vikram Patel", age: 42, gender: "Male", condition: "Anxiety", level: "Advanced", date: "2026-02-13" },
  { id: 5, name: "Meera Joshi", age: 26, gender: "Female", condition: "Pregnancy", level: "Beginner", date: "2026-02-12" },
  { id: 6, name: "Suresh Nair", age: 38, gender: "Male", condition: "Obesity", level: "Intermediate", date: "2026-02-12" },
  { id: 7, name: "Kavita Rao", age: 45, gender: "Female", condition: "Back Pain", level: "Advanced", date: "2026-02-11" },
  { id: 8, name: "Deepak Iyer", age: 33, gender: "Male", condition: "Stress", level: "Beginner", date: "2026-02-10" },
]

export default function TherapyRequestsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Therapy Requests
          </h2>
          <p className="text-sm text-muted-foreground">
            All therapy assessment submissions from users
          </p>
        </div>
        <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
          {therapyRequests.length} total
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                #
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Name
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Age
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Gender
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Condition
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Level
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Date
              </th>
            </tr>
          </thead>
          <tbody>
            {therapyRequests.map((req) => (
              <tr
                key={req.id}
                className="border-b border-border/50 last:border-0"
              >
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {req.id}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      {req.name[0]}
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      {req.name}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {req.age}
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {req.gender}
                </td>
                <td className="px-4 py-3">
                  <span className="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                    {req.condition}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {req.level}
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {req.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
