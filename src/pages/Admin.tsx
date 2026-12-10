import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Lock, LogOut, Calendar, ShoppingBag, Mail, Youtube, Linkedin, Twitter, Instagram,
  ExternalLink, LayoutDashboard, CalendarDays, FileText, Settings, Users, TrendingUp,
  Video, Quote, Link2, AlertCircle, Database
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ADMIN_PASSWORD = "paulfoh2024";
const SESSION_KEY = "paul_foh_admin_session";

interface Booking {
  id: string; name: string; email: string; date: string; time: string; type: string;
  status: "pending" | "confirmed" | "completed";
}

const mockBookings: Booking[] = [
  { id: "1", name: "John Doe", email: "john@example.com", date: "2024-01-15", time: "10:00 AM", type: "Strategy Session", status: "pending" },
  { id: "2", name: "Jane Smith", email: "jane@company.com", date: "2024-01-16", time: "2:00 PM", type: "Corporate Training", status: "confirmed" },
  { id: "3", name: "Mike Johnson", email: "mike@startup.io", date: "2024-01-14", time: "11:00 AM", type: "1-on-1 Coaching", status: "completed" },
];

const siteStats = { subscribers: "12K+", episodes: "116+", articles: "276+" };
const currentVideos = [
  { id: "vU4WS6KPlHs", title: "I Help business get leads and increase sales" },
  { id: "QtE0iGwUGTk", title: "The Truth About Owning a Home Abroad" },
  { id: "ewp8SPiHB44", title: "Sales is spiritual" },
];
const testimonials = [
  { name: "Workshop Attendee", role: "Entrepreneur", quote: "It was an amazing experience… you taught us how to market, how to sell..." },
  { name: "Corporate Client", role: "Sales Director", quote: "After implementing Paul's strategies, we saw our conversion rates increase..." },
];
const quickLinks = [
  { name: "Google Calendar", url: "https://calendar.google.com", icon: Calendar },
  { name: "Selar Store", url: "https://selar.co/paulfoh", icon: ShoppingBag },
  { name: "Substack", url: "https://paulfoh.substack.com", icon: Mail },
  { name: "YouTube Studio", url: "https://studio.youtube.com", icon: Youtube },
];
const socialLinks = [
  { name: "LinkedIn", url: "https://linkedin.com/in/paulfoh", icon: Linkedin },
  { name: "Twitter/X", url: "https://twitter.com/pauljfoh", icon: Twitter },
  { name: "Instagram", url: "https://instagram.com/pauljfoh", icon: Instagram },
  { name: "YouTube", url: "https://youtube.com/@paulfoh", icon: Youtube },
];

function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      if (password === ADMIN_PASSWORD) {
        sessionStorage.setItem(SESSION_KEY, "authenticated");
        onLogin();
      } else {
        setError("Incorrect password.");
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/20 to-background p-4">
      <div className="w-full max-w-md bg-card border border-border rounded-2xl p-8 shadow-xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-serif font-bold text-foreground">Admin Access</h1>
          <p className="text-muted-foreground mt-2">Enter password to continue</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input type="password" placeholder="Enter admin password" value={password} onChange={(e) => setPassword(e.target.value)} className="text-center" autoFocus />
          {error && <p className="text-destructive text-sm text-center">{error}</p>}
          <Button type="submit" className="w-full" disabled={isLoading}>{isLoading ? "Verifying..." : "Access Dashboard"}</Button>
        </form>
      </div>
    </div>
  );
}

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-background">
      <header className="bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-serif font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-xs text-muted-foreground">Paul Foh Website Management</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={onLogout}><LogOut className="w-4 h-4 mr-2" />Sign Out</Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-4 mx-auto">
            <TabsTrigger value="overview"><LayoutDashboard className="w-4 h-4 mr-1" /><span className="hidden sm:inline">Overview</span></TabsTrigger>
            <TabsTrigger value="bookings"><CalendarDays className="w-4 h-4 mr-1" /><span className="hidden sm:inline">Bookings</span></TabsTrigger>
            <TabsTrigger value="content"><FileText className="w-4 h-4 mr-1" /><span className="hidden sm:inline">Content</span></TabsTrigger>
            <TabsTrigger value="settings"><Settings className="w-4 h-4 mr-1" /><span className="hidden sm:inline">Settings</span></TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[{ icon: Users, stat: siteStats.subscribers, label: "Newsletter Subscribers" }, { icon: Video, stat: siteStats.episodes, label: "Podcast Episodes" }, { icon: TrendingUp, stat: siteStats.articles, label: "Articles Published" }].map((item, i) => (
                <div key={i} className="bg-card border border-border rounded-xl p-6 flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center"><item.icon className="w-6 h-6 text-primary" /></div>
                  <div><p className="text-3xl font-bold text-foreground">{item.stat}</p><p className="text-sm text-muted-foreground">{item.label}</p></div>
                </div>
              ))}
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2"><Link2 className="w-5 h-5" />Quick Links</h3>
                <div className="grid grid-cols-2 gap-3">
                  {quickLinks.map((link) => (
                    <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                      <link.icon className="w-5 h-5 text-primary" /><span className="text-sm font-medium text-foreground">{link.name}</span>
                    </a>
                  ))}
                </div>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2"><Users className="w-5 h-5" />Social Media</h3>
                <div className="grid grid-cols-2 gap-3">
                  {socialLinks.map((link) => (
                    <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                      <link.icon className="w-5 h-5 text-primary" /><span className="text-sm font-medium text-foreground">{link.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 bg-amber-500/20 rounded-full flex items-center justify-center shrink-0"><Database className="w-5 h-5 text-amber-600" /></div>
              <div><h3 className="font-semibold text-foreground mb-1">Backend Not Connected</h3><p className="text-sm text-muted-foreground">Connect Supabase to enable persistent booking storage and email notifications. These are demo entries.</p></div>
            </div>
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="p-4 border-b border-border"><h3 className="font-semibold text-foreground">All Bookings</h3></div>
              <div className="divide-y divide-border">
                {mockBookings.map((booking) => (
                  <div key={booking.id} className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center"><span className="text-sm font-bold text-primary">{booking.name.split(' ').map(n => n[0]).join('')}</span></div>
                      <div><p className="font-medium text-foreground">{booking.name}</p><p className="text-sm text-muted-foreground">{booking.email}</p></div>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full ${booking.status === 'pending' ? 'bg-amber-500/10 text-amber-600' : booking.status === 'confirmed' ? 'bg-green-500/10 text-green-600' : 'bg-muted text-muted-foreground'}`}>{booking.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="content" className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2"><Video className="w-5 h-5" />Featured Videos</h3>
              <div className="space-y-3">
                {currentVideos.map((video, i) => (
                  <div key={video.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-3"><span className="w-8 h-8 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center text-sm font-bold">{i+1}</span><div><p className="font-medium text-foreground">{video.title}</p><p className="text-xs text-muted-foreground font-mono">ID: {video.id}</p></div></div>
                    <a href={`https://youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">View →</a>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-4 flex items-center gap-1"><AlertCircle className="w-3 h-3" />Edit video IDs in src/pages/Index.tsx</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2"><Quote className="w-5 h-5" />Testimonials</h3>
              <div className="space-y-3">
                {testimonials.map((t, i) => (
                  <div key={i} className="p-4 bg-muted/30 rounded-lg"><p className="text-sm text-muted-foreground italic mb-2">"{t.quote}"</p><p className="text-sm font-medium text-foreground">{t.name} - {t.role}</p></div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2"><Lock className="w-5 h-5" />Authentication</h3>
              <div className="p-4 bg-muted/30 rounded-lg"><p className="font-medium text-foreground">Admin Password</p><p className="text-sm text-muted-foreground">Current: ••••••••••••</p></div>
              <p className="text-xs text-muted-foreground mt-4 flex items-center gap-1"><AlertCircle className="w-3 h-3" />Change password in src/pages/Admin.tsx</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2"><Link2 className="w-5 h-5" />External Links</h3>
              <div className="space-y-2 text-sm">
                <div className="p-3 bg-muted/30 rounded-lg"><span className="font-medium">Substack:</span> <span className="text-muted-foreground font-mono">paulfoh.substack.com</span></div>
                <div className="p-3 bg-muted/30 rounded-lg"><span className="font-medium">Selar:</span> <span className="text-muted-foreground font-mono">selar.co/paulfoh</span></div>
                <div className="p-3 bg-muted/30 rounded-lg"><span className="font-medium">Booking:</span> <span className="text-muted-foreground font-mono">/book</span></div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  useEffect(() => { if (sessionStorage.getItem(SESSION_KEY) === "authenticated") setIsAuthenticated(true); }, []);
  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => { sessionStorage.removeItem(SESSION_KEY); setIsAuthenticated(false); };
  return isAuthenticated ? <AdminDashboard onLogout={handleLogout} /> : <AdminLogin onLogin={handleLogin} />;
}
