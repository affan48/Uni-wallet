import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { useTheme } from 'next-themes';
import { ThemeToggleSimple } from '@/components/ThemeToggle';
import logoDark from '@/assets/logo-dark.png';
import logoLight from '@/assets/logo-light.png';

const demoCredentials: Record<string, { email: string; password: string; label: string }> = {
  student: { email: 'student@university.edu', password: 'demo123', label: 'Student' },
  vendor: { email: 'vendor@university.edu', password: 'demo123', label: 'Vendor' },
  kitchen: { email: 'kitchen@university.edu', password: 'demo123', label: 'Kitchen Staff' },
  admin: { email: 'admin@university.edu', password: 'demo123', label: 'Administrator' },
};

const LoginPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { resolvedTheme } = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  // Pre-fill credentials based on role parameter
  useEffect(() => {
    const role = searchParams.get('role');
    if (role && demoCredentials[role]) {
      setEmail(demoCredentials[role].email);
      setPassword(demoCredentials[role].password);
      setSelectedRole(role);
    }
  }, [searchParams]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login - replace with real auth later
    setTimeout(() => {
      setIsLoading(false);
      
      // Demo routing based on email domain
      if (email.includes('admin')) {
        toast.success('Welcome Admin!');
        navigate('/admin');
      } else if (email.includes('vendor')) {
        toast.success('Welcome Vendor!');
        navigate('/vendor');
      } else if (email.includes('kitchen')) {
        toast.success('Welcome Kitchen Staff!');
        navigate('/kitchen');
      } else {
        toast.success('Welcome Student!');
        navigate('/student');
      }
    }, 1000);
  };

  const selectDemoRole = (role: string) => {
    setEmail(demoCredentials[role].email);
    setPassword(demoCredentials[role].password);
    setSelectedRole(role);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
      {/* Top Bar */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
        <Link to="/">
          <Button variant="ghost" size="sm" className="gap-2">
            <Home className="w-4 h-4" />
            Home
          </Button>
        </Link>
        <ThemeToggleSimple />
      </div>

      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <img 
            src={resolvedTheme === 'dark' ? logoDark : logoLight} 
            alt="UniWallet" 
            className="h-20 w-auto mx-auto object-contain"
          />
        </div>

        <Card className="border-border/50">
          <CardHeader className="text-center pb-4">
            <CardTitle className="font-display text-xl">
              {selectedRole ? `${demoCredentials[selectedRole].label} Login` : 'Welcome Back'}
            </CardTitle>
            <CardDescription>Sign in to your account</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Quick Role Selection */}
            <div className="grid grid-cols-4 gap-2 mb-6">
              {Object.entries(demoCredentials).map(([role, creds]) => (
                <Button
                  key={role}
                  type="button"
                  variant={selectedRole === role ? 'default' : 'outline'}
                  size="sm"
                  className="text-xs"
                  onClick={() => selectDemoRole(role)}
                >
                  {creds.label.split(' ')[0]}
                </Button>
              ))}
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@university.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-11 h-12 rounded-xl"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-11 pr-11 h-12 rounded-xl"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-border" />
                  <span className="text-muted-foreground">Remember me</span>
                </label>
                <Link to="/forgot-password" className="text-primary hover:underline font-medium">
                  Forgot password?
                </Link>
              </div>

              <Button type="submit" className="w-full h-12" disabled={isLoading}>
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">Don't have an account? </span>
              <Link to="/signup" className="text-primary hover:underline font-semibold">
                Sign up
              </Link>
            </div>

            {/* Demo hint */}
            <div className="mt-6 p-3 bg-secondary rounded-xl text-xs text-muted-foreground">
              <p className="font-semibold text-foreground mb-1">Demo Login:</p>
              <p>Click a role button above to auto-fill credentials, or use email with "admin", "vendor", or "kitchen".</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;