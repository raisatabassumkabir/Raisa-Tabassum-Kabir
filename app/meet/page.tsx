import { Calendar, Mail, Clock, MapPin } from "lucide-react";



const meetingTypes = [
  {
    id: "15min",
    title: "Quick Chat",
    duration: "15 minutes",
    description: "Perfect for a quick introduction or brief question.",
    topics: ["Quick introduction", "General inquiry", "Networking"],
  },
  {
    id: "30min",
    title: "Strategy Call",
    duration: "30 minutes",
    description: "Discuss projects, opportunities, or technical challenges.",
    topics: ["Project discussion", "Job opportunities", "Technical consultation"],
  },
  {
    id: "60min",
    title: "Deep Dive",
    duration: "60 minutes",
    description: "Detailed discussion about architecture, systems design, or collaboration.",
    topics: ["Systems design", "Architecture review", "Potential collaboration"],
  },
];

export default function MeetPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl text-center mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-6">
            <Calendar className="text-primary" size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Let&apos;s Meet</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Schedule a time to chat about distributed systems, cloud architecture,
            or potential opportunities. Meetings are conducted via Zoom or Google Meet.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Meeting Types */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold mb-6">Choose a Meeting Type</h2>
            {meetingTypes.map((type) => (
              <a
                key={type.id}
                href={`mailto:kabirraisatabassum@gmail.com?subject=Requesting: ${type.title}&body=Hi Raisa,%0D%0A%0D%0AI would like to schedule a ${type.title} (${type.duration}).%0D%0A%0D%0APreferred times:%0D%0A-%0D%0A%0D%0ATopic:%0D%0A-`}
                className="block glass p-6 rounded-xl hover:glow-hover transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                      {type.title}
                    </h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Clock size={14} />
                      {type.duration}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  {type.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {type.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-2 py-1 text-xs bg-muted/50 rounded-full"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>

          {/* Info Side */}
          <div className="space-y-6">
            {/* Info Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="glass p-4 rounded-lg">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <MapPin size={16} />
                  <span>Location</span>
                </div>
                <p className="font-medium">Remote (Zoom/Google Meet)</p>
              </div>
              <div className="glass p-4 rounded-lg">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Clock size={16} />
                  <span>Timezone</span>
                </div>
                <p className="font-medium">Auto-detected</p>
              </div>
            </div>

            {/* General Contact */}
            <div className="glass p-8 rounded-xl">
              <h3 className="text-xl font-semibold mb-3">General Inquiries</h3>
              <p className="text-muted-foreground mb-6">
                Not sure which meeting type fits best? Or just want to say hi?
                Feel free to send a general email.
              </p>
              <a
                href="mailto:kabirraisatabassum@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors w-full justify-center"
              >
                <Mail size={18} />
                Send an Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
