import { useState } from 'react';
import { ArrowLeft, User, Camera, Mail, Phone, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { currentUser } from '@/data/mockData';

const StudentEditProfile = () => {
  const [formData, setFormData] = useState({
    name: currentUser.name,
    email: currentUser.email,
    phone: '0300-1234567',
    studentId: '23SP-052-SE',
    department: 'Software Engineering',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Profile updated successfully!');
    }, 1000);
  };

  return (
    <div className="pb-24 px-4 pt-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/student/settings">
          <Button variant="ghost" size="icon" className="rounded-xl">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="font-display font-extrabold text-2xl text-foreground">Edit Profile</h1>
          <p className="text-muted-foreground text-sm">Update your information</p>
        </div>
      </div>

      {/* Profile Photo */}
      <div className="flex flex-col items-center">
        <div className="relative">
          <div className="w-28 h-28 rounded-3xl bg-primary flex items-center justify-center shadow-lg">
            <User className="w-14 h-14 text-primary-foreground" />
          </div>
          <button className="absolute bottom-0 right-0 w-10 h-10 rounded-xl bg-gold flex items-center justify-center shadow-lg">
            <Camera className="w-5 h-5 text-gold-foreground" />
          </button>
        </div>
        <p className="text-sm text-muted-foreground mt-3">Tap to change photo</p>
      </div>

      {/* Form */}
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="pl-11 h-12 rounded-xl"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="pl-11 h-12 rounded-xl"
              disabled
            />
          </div>
          <p className="text-xs text-muted-foreground">Email cannot be changed</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="pl-11 h-12 rounded-xl"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="studentId">Student ID</Label>
          <Input
            id="studentId"
            value={formData.studentId}
            className="h-12 rounded-xl"
            disabled
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="department">Department</Label>
          <Input
            id="department"
            value={formData.department}
            className="h-12 rounded-xl"
            disabled
          />
        </div>
      </div>

      {/* Save Button */}
      <Button variant="hero" size="xl" className="w-full" onClick={handleSave} disabled={isLoading}>
        <Save className="w-5 h-5 mr-2" />
        {isLoading ? 'Saving...' : 'Save Changes'}
      </Button>
    </div>
  );
};

export default StudentEditProfile;
