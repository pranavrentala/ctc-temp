// PendingTab.tsx - Updated interface
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Eye, Check, X, Loader2, GraduationCap, Calendar } from 'lucide-react';
import { UserData } from './types';
import { format } from 'date-fns';
import { getInitials, getRoleColor, getStatusColor, getRoleIcon } from './utils';

interface PendingTabProps {
  users: UserData[];  // This should already be filtered users
  processingAction: string | null;
  onViewUser: (user: UserData) => void;
  onApproveUser: (userId: number, action: 'approve') => void;
  onRejectUser: (userId: number, action: 'reject') => void;
}

export default function PendingTab({
  users,
  processingAction,
  onViewUser,
  onApproveUser,
  onRejectUser,
}: PendingTabProps) {
  
  if (users.length === 0) {
    return (
      <Card className="p-12">
        <div className="text-center">
          <Check className="w-12 h-12 text-amber-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">No Pending Requests</h3>
          <p className="text-slate-500">All registration requests have been processed</p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <Card key={user.id}>
            <CardContent className="p-6">
              {/* Rest of the component remains the same */}
              <div className="text-center mb-6">
                <Avatar className="w-24 h-24 mx-auto mb-4">
                  <AvatarFallback className="text-xl bg-amber-100 text-amber-800">
                    {getInitials(user.fullName)}
                  </AvatarFallback>
                </Avatar>
                <Badge className={`${getStatusColor(user.status)} text-white`}>
                  {user.status}
                </Badge>
                <h3 className="font-bold text-xl mt-2">{user.fullName}</h3>
                <p className="text-slate-500">{user.email}</p>
                <Badge className={`${getRoleColor(user.userType)} text-white gap-2 mt-2`}>
                  {getRoleIcon(user.userType)}
                  {user.userType}
                </Badge>
              </div>

              <Separator className="my-4" />

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <GraduationCap className="w-5 h-5 text-slate-400" />
                  <span>{user.department}</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-slate-400" />
                  <span>
                    Applied: {format(new Date(user.registrationDate), 'MMM dd, yyyy')}
                  </span>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="flex gap-3">
                <Button
                  onClick={() => onViewUser(user)}
                  variant="outline"
                  className="flex-1 gap-2"
                >
                  <Eye className="w-4 h-4" />
                  View
                </Button>
                
                <Button
                  onClick={() => onApproveUser(user.id, 'approve')}
                  disabled={processingAction === `approve-${user.id}`}
                  className="flex-1 gap-2 bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  {processingAction === `approve-${user.id}` ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Check className="w-4 h-4" />
                  )}
                  Approve
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => onRejectUser(user.id, 'reject')}
                  disabled={processingAction === `reject-${user.id}`}
                  className="flex-1 gap-2 border-rose-500 text-rose-600 hover:bg-rose-50"
                >
                  {processingAction === `reject-${user.id}` ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <X className="w-4 h-4" />
                  )}
                  Reject
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}