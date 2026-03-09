// EventsTab.tsx - Updated interface
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CalendarDays, MapPin, Calendar, Clock, Plus, List, Edit, Trash2 } from 'lucide-react';
import { Event } from './types';
import { formatDisplayDate } from './utils';  // Import from utils instead

interface EventsTabProps {
  events: Event[];
  onAddEvent: () => void;
  onEditEvent: (event: Event) => void;
  onDeleteEvent: (event: Event) => void;
  onManageEvents: () => void;
}

export default function EventsTab({
  events,
  onAddEvent,
  onEditEvent,
  onDeleteEvent,
  onManageEvents,
}: EventsTabProps) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">
          Manage Community Events ({events.length})
        </h3>
        <div className="flex gap-3">
          <Button 
            onClick={onManageEvents}
            variant="outline"
            className="border-violet-500 text-violet-600 hover:bg-violet-50"
          >
            <List className="w-4 h-4" />
            Manage Events
          </Button>
          <Button 
            onClick={onAddEvent}
            className="bg-violet-600 hover:bg-violet-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Event
          </Button>
        </div>
      </div>

      {events.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <Card key={event.id}>
              <CardContent className="p-6">
                <div className="flex justify-between mb-4">
                  <div>
                    <h4 className="font-bold text-lg line-clamp-1">
                      {event.eventName}
                    </h4>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onEditEvent(event)}
                      className="h-8 w-8 p-0"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onDeleteEvent(event)}
                      className="h-8 w-8 p-0 text-rose-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <p className="text-sm text-slate-500 mb-4 line-clamp-2">
                  {event.eventDescription}
                </p>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span>
                      {formatDisplayDate(event.date)} at {event.time}  {/* Use imported function */}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span>{event.venue}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12">
          <div className="text-center">
            <CalendarDays className="w-12 h-12 text-violet-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">No Events Yet</h3>
            <p className="text-slate-500 mb-6">Start by adding your first community event</p>
            <div className="flex gap-3 justify-center">
              <Button 
                onClick={onManageEvents}
                variant="outline"
                className="border-violet-500 text-violet-600"
              >
                <List className="w-4 h-4 mr-2" />
                Manage Events
              </Button>
              <Button 
                onClick={onAddEvent}
                className="bg-violet-600 hover:bg-violet-700 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create First Event
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}