import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Calendar, Clock, MapPin, List, Edit, Trash2, MoreVertical, Plus } from 'lucide-react';
import { Event } from '../types';
import { formatDisplayDate } from '../utils';

interface ManageEventsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  events: Event[];
  formatDisplayDate: (date: string) => string;
  onEditEvent: (event: Event) => void;
  onDeleteEvent: (event: Event) => void;
  onAddEvent: () => void;
}

export default function ManageEventsDialog({
  open,
  onOpenChange,
  events,
  formatDisplayDate,
  onEditEvent,
  onDeleteEvent,
  onAddEvent,
}: ManageEventsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <List className="w-6 h-6 text-violet-600" />
            Manage Events ({events.length})
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {events.length > 0 ? (
            <div className="space-y-4">
              {events.map((event) => (
                <div 
                  key={event.id} 
                  className="flex items-center justify-between p-4 rounded-lg border hover:bg-slate-50 cursor-pointer"
                  onClick={() => onEditEvent(event)}
                >
                  <div className="flex-1 min-w-0">
                    <div className="mb-1">
                      <h4 className="font-semibold truncate">
                        {event.eventName}
                      </h4>
                    </div>
                    <p className="text-sm text-slate-500 truncate mb-1">
                      {event.eventDescription}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDisplayDate(event.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {event.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {event.venue}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onEditEvent(event)}>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit Event
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          className="text-rose-600"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteEvent(event);
                          }}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete Event
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Calendar className="w-8 h-8 text-violet-500 mx-auto mb-4" />
              <p className="text-slate-500">No events to manage</p>
            </div>
          )}
        </div>
        
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
          <Button
            onClick={onAddEvent}
            className="bg-violet-600 hover:bg-violet-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Event
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}