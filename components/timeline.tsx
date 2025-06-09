interface TimelineEvent {
  year: string
  title: string
  description: string
}

interface TimelineProps {
  events: TimelineEvent[]
}

export default function Timeline({ events }: TimelineProps) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-blue-200"></div>

      {/* Timeline events */}
      <div className="space-y-8">
        {events.map((event, index) => (
          <div key={index} className="relative pl-12">
            {/* Circle marker */}
            <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-blue-100 border-4 border-white flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-blue-600"></div>
            </div>

            {/* Content */}
            <div>
              <span className="text-sm font-semibold text-blue-600">{event.year}</span>
              <h3 className="text-lg font-medium mt-1">{event.title}</h3>
              <p className="text-gray-600 mt-1">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
