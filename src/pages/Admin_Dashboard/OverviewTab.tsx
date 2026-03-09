import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import { Clock, Users } from 'lucide-react';
import { ChevronRight } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { UserData } from './types';
import { getInitials } from './utils';

interface OverviewTabProps {
  pendingUsers: UserData[];
  approvedUsers: UserData[];
  onViewUser: (user: UserData) => void;
}

export default function OverviewTab({ pendingUsers, approvedUsers, onViewUser }: OverviewTabProps) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader className="bg-amber-50 dark:bg-amber-900/20 border-b">
            <CardTitle className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-amber-600" />
              Recent Pending Requests
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {pendingUsers.slice(0, 5).map((user) => (
              <div 
                key={user.id} 
                className="flex items-center justify-between p-4 border-b cursor-pointer hover:bg-slate-50"
                onClick={() => onViewUser(user)}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-amber-100 text-amber-800">
                      {getInitials(user.fullName)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{user.fullName}</p>
                    <p className="text-sm text-slate-500">{user.email}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="bg-emerald-50 dark:bg-emerald-900/20 border-b">
            <CardTitle className="flex items-center gap-3">
              <Users className="w-5 h-5 text-emerald-600" />
              Recent Approved Users
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {approvedUsers.slice(0, 5).map((user) => (
              <div 
                key={user.id} 
                className="flex items-center justify-between p-4 border-b cursor-pointer hover:bg-slate-50"
                onClick={() => onViewUser(user)}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-emerald-100 text-emerald-800">
                      {getInitials(user.fullName)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{user.fullName}</p>
                    <p className="text-sm text-slate-500">{user.department}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}