import { useState } from 'react';
import { Search, Plus, Edit, Trash2, MoreVertical, UserCheck, UserX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const mockUsers = [
  { id: 'U001', name: 'M. Affan Ahmed', email: '23sp-052-se@students.uitu.edu.pk', role: 'student', status: 'active', balance: 37.54 },
  { id: 'U002', name: 'Bilal Ahmed', email: '23sp-051-se@students.uitu.edu.pk', role: 'student', status: 'active', balance: 45.00 },
  { id: 'U003', name: 'Abdul Wasay', email: '23sp-050-se@students.uitu.edu.pk', role: 'student', status: 'active', balance: 12.30 },
  { id: 'U004', name: 'Oneeb Arif', email: '22fa-002-se@students.uitu.edu.pk', role: 'student', status: 'inactive', balance: 0.00 },
  { id: 'V001', name: 'Canteen Vendor 1', email: 'vendor1@canteen.edu.pk', role: 'vendor', status: 'active', balance: 0 },
  { id: 'K001', name: 'Kitchen Staff 1', email: 'kitchen1@canteen.edu.pk', role: 'kitchen', status: 'active', balance: 0 },
];

const AdminUsers = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="font-display font-bold text-2xl text-foreground">User Management</h1>
        <Button variant="hero">
          <Plus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="h-10 px-4 rounded-lg bg-secondary border-0 text-foreground"
        >
          <option value="all">All Roles</option>
          <option value="student">Students</option>
          <option value="vendor">Vendors</option>
          <option value="kitchen">Kitchen Staff</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      {/* Users Table */}
      <div className="bg-card rounded-2xl border border-border/50 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary/50">
              <tr>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">User</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Role</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Balance</th>
                <th className="text-left px-5 py-3 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-semibold">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium capitalize ${
                      user.role === 'admin' ? 'bg-primary/10 text-primary' :
                      user.role === 'vendor' ? 'bg-accent/10 text-accent' :
                      user.role === 'kitchen' ? 'bg-warning/10 text-warning' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                      user.status === 'active' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
                    }`}>
                      {user.status === 'active' ? <UserCheck className="w-3 h-3" /> : <UserX className="w-3 h-3" />}
                      {user.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-semibold text-foreground">
                    {user.role === 'student' ? `Rs. ${user.balance.toFixed(0)}` : '—'}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
