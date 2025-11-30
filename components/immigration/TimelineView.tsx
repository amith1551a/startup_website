"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, Circle, Calendar } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type TimelineEvent = {
  id: string;
  title: string;
  description: string | null;
  date: string;
  completed: boolean;
  created_at: string;
};

interface TimelineViewProps {
  caseId: string;
}

// Default timeline events based on case status
const getDefaultTimeline = (): Omit<TimelineEvent, "id" | "created_at">[] => [
  {
    title: "Initial Consultation",
    description: "Initial consultation with immigration attorney",
    date: new Date().toISOString(),
    completed: true,
  },
  {
    title: "Document Collection",
    description: "Collecting required documents",
    date: new Date().toISOString(),
    completed: false,
  },
  {
    title: "Application Preparation",
    description: "Preparing visa application forms",
    date: new Date().toISOString(),
    completed: false,
  },
  {
    title: "Attorney Review",
    description: "Attorney reviewing application",
    date: new Date().toISOString(),
    completed: false,
  },
  {
    title: "Application Filed",
    description: "Application submitted to USCIS",
    date: new Date().toISOString(),
    completed: false,
  },
  {
    title: "Interview Scheduled",
    description: "Consulate interview scheduled",
    date: new Date().toISOString(),
    completed: false,
  },
  {
    title: "Decision",
    description: "Visa decision received",
    date: new Date().toISOString(),
    completed: false,
  },
];

export function TimelineView({ caseId }: TimelineViewProps) {
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTimelineEvents();
  }, [caseId]);

  const fetchTimelineEvents = async () => {
    setLoading(true);
    try {
      const supabase = createClient();
      const { data: timelineEvents, error } = await supabase
        .from("timeline_events")
        .select("*")
        .eq("immigration_case_id", caseId)
        .order("date", { ascending: true });

      if (error) {
        console.error("Error fetching timeline events:", error);
        // Use default timeline if no events exist
        const defaultEvents = getDefaultTimeline().map((event, index) => ({
          ...event,
          id: `default-${index}`,
          created_at: new Date().toISOString(),
        }));
        setEvents(defaultEvents);
      } else {
        // If no events exist, use default timeline
        if (timelineEvents.length === 0) {
          const defaultEvents = getDefaultTimeline().map((event, index) => ({
            ...event,
            id: `default-${index}`,
            created_at: new Date().toISOString(),
          }));
          setEvents(defaultEvents);
        } else {
          setEvents(timelineEvents);
        }
      }
    } catch (error) {
      console.error("Error fetching timeline events:", error);
      const defaultEvents = getDefaultTimeline().map((event, index) => ({
        ...event,
        id: `default-${index}`,
        created_at: new Date().toISOString(),
      }));
      setEvents(defaultEvents);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="text-center text-gray-500">Loading timeline...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Case Timeline</CardTitle>
        <CardDescription>Track important milestones and deadlines</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />

          <div className="space-y-6">
            {events.map((event, index) => {
              const isLast = index === events.length - 1;
              const isCompleted = event.completed;
              const isUpcoming = !isCompleted && index > 0 && events[index - 1]?.completed;

              return (
                <div key={event.id} className="relative flex items-start gap-4">
                  {/* Timeline dot */}
                  <div className="relative z-10 flex-shrink-0">
                    {isCompleted ? (
                      <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                        <CheckCircle className="h-6 w-6 text-green-600" />
                      </div>
                    ) : isUpcoming ? (
                      <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                        <Clock className="h-6 w-6 text-blue-600" />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                        <Circle className="h-6 w-6 text-gray-400" />
                      </div>
                    )}
                  </div>

                  {/* Event content */}
                  <div className="flex-1 pb-6">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className={`font-medium ${isCompleted ? "text-gray-900" : "text-gray-700"}`}>
                        {event.title}
                      </h4>
                      {isCompleted && (
                        <Badge className="bg-green-100 text-green-800 text-xs">
                          Completed
                        </Badge>
                      )}
                      {isUpcoming && (
                        <Badge className="bg-blue-100 text-blue-800 text-xs">
                          Upcoming
                        </Badge>
                      )}
                    </div>
                    {event.description && (
                      <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                    )}
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(event.date)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

