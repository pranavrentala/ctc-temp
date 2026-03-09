import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { AlertCircle, Trash2 } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { UserData, Event } from '../types';
import { getInitials } from '../utils';
import { formatDisplayDate } from '../utils';

interface ConfirmDialogsProps {
  userToDelete: UserData | null;
  eventToDelete: Event | null;
  showDeleteConfirm: boolean;
  showEventDeleteConfirm: boolean;
  onCloseDeleteConfirm: () => void;
  onCloseEventDeleteConfirm: () => void;
  onConfirmDeleteUser: (user: UserData) => void;
  onConfirmDeleteEvent: (eventId: number) => void;
}

export default function ConfirmDialogs({
  userToDelete,
  eventToDelete,
  showDeleteConfirm,
  showEventDeleteConfirm,
  onCloseDeleteConfirm,
  onCloseEventDeleteConfirm,
  onConfirmDeleteUser,
  onConfirmDeleteEvent,
}: ConfirmDialogsProps) {
  return (
    <>
      <Dialog open={showDeleteConfirm} onOpenChange={onCloseDeleteConfirm}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-rose-600">
              <AlertCircle className="h-6 w-6" />
              Confirm User Removal
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            {userToDelete && (
              <>
                <div className="p-4 bg-rose-50 rounded-xl">
                  <p className="text-sm text-rose-700">
                    Are you sure you want to remove {userToDelete.fullName}? This action cannot be undone.
                  </p>
                </div>
                
                <div className="flex items-center gap-4 p-4 bg-slate-100 rounded-xl">
                  <Avatar className="h-14 w-14">
                    <AvatarFallback className="bg-rose-100 text-rose-800">
                      {getInitials(userToDelete.fullName)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-bold">{userToDelete.fullName}</p>
                    <p className="text-sm text-slate-600">{userToDelete.email}</p>
                    <p className="text-sm text-slate-500">{userToDelete.department}</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={onCloseDeleteConfirm}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => onConfirmDeleteUser(userToDelete)}
                    className="flex-1 gap-2 border-rose-500 text-rose-600"
                  >
                    <Trash2 className="w-4 h-4" />
                    Remove User
                  </Button>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showEventDeleteConfirm} onOpenChange={onCloseEventDeleteConfirm}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-rose-600">
              <AlertCircle className="h-6 w-6" />
              Confirm Event Deletion
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            {eventToDelete && (
              <>
                <div className="p-4 bg-rose-50 rounded-xl">
                  <p className="text-sm text-rose-700">
                    Are you sure you want to delete "{eventToDelete.eventName}"? This action cannot be undone.
                  </p>
                </div>
                
                <div className="p-4 bg-slate-100 rounded-xl">
                  <div className="mb-3">
                    <p className="font-bold">{eventToDelete.eventName}</p>
                    <p className="text-sm text-slate-600">
                      {formatDisplayDate(eventToDelete.date)} at {eventToDelete.time}
                    </p>
                    <p className="text-sm text-slate-500">{eventToDelete.venue}</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={onCloseEventDeleteConfirm}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => onConfirmDeleteEvent(eventToDelete.id)}
                    className="flex-1 gap-2 border-rose-500 text-rose-600"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Event
                  </Button>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}