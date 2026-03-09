import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import { Event } from '../types';

interface EventDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  event: Event | null;
  newEvent: {
    eventName: string;
    eventDescription: string;
    date: string;
    time: string;
    venue: string;
  };
  isSubmitting: boolean;
  onSave: () => void;
  onChange: (event: any) => void;
  onCancel: () => void;
}

export default function EventDialog({
  open,
  onOpenChange,
  event,
  newEvent,
  isSubmitting,
  onSave,
  onChange,
  onCancel,
}: EventDialogProps) {
  
  const currentEvent = event || newEvent;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            {event ? 'Edit Event' : 'Create New Event'}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="eventName">Event Name *</Label>
                <Input
                  id="eventName"
                  value={currentEvent.eventName}
                  onChange={(e) => onChange({...currentEvent, eventName: e.target.value})}
                  placeholder="Enter event name"
                  className="mt-2"
                />
              </div>
              
              <div>
                <Label htmlFor="date">Date *</Label>
                <Input
                  id="date"
                  type="date"
                  value={currentEvent.date}
                  onChange={(e) => onChange({...currentEvent, date: e.target.value})}
                  className="mt-2"
                />
              </div>
              
              <div>
                <Label htmlFor="time">Time *</Label>
                <Input
                  id="time"
                  type="time"
                  value={currentEvent.time}
                  onChange={(e) => onChange({...currentEvent, time: e.target.value})}
                  className="mt-2"
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="venue">Venue *</Label>
                <Input
                  id="venue"
                  value={currentEvent.venue}
                  onChange={(e) => onChange({...currentEvent, venue: e.target.value})}
                  placeholder="Enter venue"
                  className="mt-2"
                />
              </div>
            </div>
          </div>
          
          <div>
            <Label htmlFor="eventDescription">Event Description *</Label>
            <Textarea
              id="eventDescription"
              value={currentEvent.eventDescription}
              onChange={(e) => onChange({...currentEvent, eventDescription: e.target.value})}
              placeholder="Enter event description"
              className="mt-2 min-h-[120px]"
            />
          </div>
          
          <DialogFooter>
            <Button
              variant="outline"
              onClick={onCancel}
            >
              Cancel
            </Button>
            <Button
              onClick={onSave}
              disabled={isSubmitting || 
                !currentEvent.eventName || !currentEvent.eventDescription || 
                !currentEvent.date || !currentEvent.time || !currentEvent.venue
              }
              className="bg-violet-600 hover:bg-violet-700 text-white"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {event ? 'Updating...' : 'Creating...'}
                </>
              ) : (
                <>
                  {event ? 'Update Event' : 'Create Event'}
                </>
              )}
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}