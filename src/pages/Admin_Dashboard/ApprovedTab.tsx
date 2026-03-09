// ApprovedTab.tsx - Updated interface
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Eye, Trash2, GraduationCap, Calendar, Users } from 'lucide-react';
import { UserData } from './types';
import { format } from 'date-fns';
import { getInitials, getRoleColor, getStatusColor, getRoleIcon } from './utils';

interface ApprovedTabProps {
  users: UserData[];  // This should already be filtered users
  onViewUser: (user: UserData) => void;
  onDeleteUser: (user: UserData) => void;
}

export default function ApprovedTab({
  users,
  onViewUser,
  onDeleteUser,
}: ApprovedTabProps) {
  
  return (
    <div className="space-y-8">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">
          Contact Directory: {users.length} members
        </h3>
      </div>

      {users.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {users.map((user) => (
            <Card key={user.id}>
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <Avatar className="w-20 h-20 mx-auto mb-4">
                    <AvatarFallback className="bg-emerald-100 text-emerald-800">
                      {getInitials(user.fullName)}
                    </AvatarFallback>
                  </Avatar>
                  <Badge className={`${getStatusColor(user.status)} text-white`}>
                    {user.status}
                  </Badge>
                  <h3 className="font-bold text-lg mt-2">{user.fullName}</h3>
                  <p className="text-sm text-slate-500">{user.email}</p>
                  <Badge className={`${getRoleColor(user.userType)} text-white gap-1 mt-2`}>
                    {getRoleIcon(user.userType)}
                    {user.userType}
                  </Badge>
                </div>

                <Separator className="my-4" />

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-slate-400" />
                    <span className="text-sm truncate">{user.department}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span className="text-sm">
                      Joined: {format(new Date(user.registrationDate), 'MMM yyyy')}
                    </span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="flex gap-2">
                  <Button
                    onClick={() => onViewUser(user)}
                    variant="outline"
                    className="flex-1 gap-2 text-sm"
                  >
                    <Eye className="w-3 h-3" />
                    Details
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={() => onDeleteUser(user)}
                    className="flex-1 gap-2 text-sm border-rose-500 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-3 h-3" />
                    Remove
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12">
          <div className="text-center">
            <Users className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">No Approved Users</h3>
            <p className="text-slate-500">Start by approving pending registration requests</p>
          </div>
        </Card>
      )}
    </div>
  );
}