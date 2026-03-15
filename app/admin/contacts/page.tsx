/**
 * Admin - Contact Messages Page
 * 
 * Displays all contact form submissions.
 * In production, this data would be fetched from Supabase.
 */

const contactMessages = [
  { id: 1, name: "Sanjay Kumar", phone: "+91 99887 76655", message: "I would like to know about prenatal yoga classes. When do they start?", date: "2026-02-14" },
  { id: 2, name: "Divya Singh", phone: "+91 88776 65544", message: "Can I book a private therapy session for my mother who has back pain?", date: "2026-02-14" },
  { id: 3, name: "Amit Raj", phone: "+91 77665 54433", message: "What are the timings for Hatha Yoga classes on weekdays?", date: "2026-02-13" },
  { id: 4, name: "Neha Kapoor", phone: "+91 66554 43322", message: "I am interested in the corporate wellness program for my company.", date: "2026-02-12" },
  { id: 5, name: "Rohan Mehta", phone: "+91 55443 32211", message: "Do you offer online therapy sessions? I am based outside Delhi.", date: "2026-02-11" },
]

export default function ContactsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold text-foreground">
            Contact Messages
          </h2>
          <p className="text-sm text-muted-foreground">
            All messages received through the contact form
          </p>
        </div>
        <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
          {contactMessages.length} messages
        </span>
      </div>

      {/* Message Cards */}
      <div className="flex flex-col gap-4">
        {contactMessages.map((msg) => (
          <div
            key={msg.id}
            className="rounded-2xl border border-border bg-card p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {msg.name[0]}
                </div>
                <div>
                  <p className="font-medium text-foreground">{msg.name}</p>
                  <p className="text-xs text-muted-foreground">{msg.phone}</p>
                </div>
              </div>
              <span className="text-xs text-muted-foreground">{msg.date}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {msg.message}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
