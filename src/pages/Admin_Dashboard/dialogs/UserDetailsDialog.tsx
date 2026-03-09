import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { UserData } from '../types';
import { format } from 'date-fns';
import { getInitials, getRoleColor, getStatusColor, getRoleIcon } from '../utils';

interface UserDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: UserData | null;
  onApprove: (userId: number, action: 'approve') => void;
  onReject: (userId: number, action: 'reject') => void;
  onDelete: (user: UserData) => void;
  processingAction: string | null;
}

export default function UserDetailsDialog({
  open,
  onOpenChange,
  user,
  onApprove,
  onReject,
  onDelete,
  processingAction,
}: UserDetailsDialogProps) {
  
  if (!user) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-4 mb-6">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="text-xl bg-indigo-100 text-indigo-800">
                {getInitials(user.fullName)}
              </AvatarFallback>
            </Avatar>
            <div>
              <DialogTitle className="text-2xl font-bold">
                {user.fullName}
              </DialogTitle>
              <p className="text-slate-500">{user.email}</p>
            </div>
          </div>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label>Username</Label>
                <p className="font-semibold">{user.username}</p>
              </div>
              <div>
                <Label>User Type</Label>
                <Badge className={`${getRoleColor(user.userType)} text-white gap-2`}>
                  {getRoleIcon(user.userType)}
                  {user.userType}
                </Badge>
              </div>
              <div>
                <Label>Status</Label>
                <Badge className={`${getStatusColor(user.status)} text-white`}>
                  {user.status}
                </Badge>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label>Department</Label>
                <p className="font-semibold">{user.department}</p>
              </div>
              <div>
                <Label>Phone</Label>
                <p className="font-semibold">{user.phone}</p>
              </div>
              <div>
                <Label>Registration Date</Label>
                <p className="font-semibold">
                  {format(new Date(user.registrationDate), 'PPpp')}
                </p>
              </div>
            </div>
          </div>

          <Separator />
          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
            
            {user.status === 'PENDING' ? (
              <>
                <Button
                  onClick={() => {
                    onReject(user.id, 'reject');
                    onOpenChange(false);
                  }}
                  variant="outline"
                  className="border-rose-500 text-rose-600"
                >
                  Reject
                </Button>
                <Button
                  onClick={() => {
                    onApprove(user.id, 'approve');
                    onOpenChange(false);
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  Approve
                </Button>
              </>
            ) : (
              <Button
                variant="outline"
                onClick={() => {
                  onOpenChange(false);
                  onDelete(user);
                }}
                className="border-rose-500 text-rose-600"
              >
                Delete User
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}