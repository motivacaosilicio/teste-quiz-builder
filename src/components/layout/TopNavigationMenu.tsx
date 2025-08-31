import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  LayoutDashboard, 
  Hammer, 
  GitBranch, 
  Palette, 
  Settings, 
  Shield,
  User,
  LogOut
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const TopNavigationMenu = () => {
  const location = useLocation();
  
  const navigationItems = [
    { 
      id: 'dashboard', 
      name: 'Dashboard', 
      path: '/dashboard', 
      icon: LayoutDashboard 
    },
    { 
      id: 'builder', 
      name: 'Construtor', 
      path: '/builder', 
      icon: Hammer 
    },
    { 
      id: 'flow', 
      name: 'Fluxo', 
      path: '/flow', 
      icon: GitBranch 
    },
    { 
      id: 'design', 
      name: 'Design', 
      path: '/design', 
      icon: Palette 
    },
    { 
      id: 'settings', 
      name: 'Configurações', 
      path: '/settings', 
      icon: Settings 
    },
    { 
      id: 'admin', 
      name: 'Admin', 
      path: '/admin', 
      icon: Shield 
    },
  ];

  const isActive = (path: string) => location.pathname === path;

  // Mock user data - replace with real user context
  const user = {
    name: "Usuário Admin",
    email: "admin@example.com",
    role: "superadmin" // superadmin, admin, user
  };

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo/Brand */}
        <div className="flex items-center space-x-4">
          <Link to="/dashboard" className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">FF</span>
            </div>
            <span className="font-bold text-lg">FunnelFlow</span>
          </Link>
        </div>

        {/* Navigation Menu */}
        <nav className="flex items-center space-x-1">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            const active = isActive(item.path);
            
            return (
              <Button
                key={item.id}
                variant={active ? "default" : "ghost"}
                size="sm"
                asChild
                className={`
                  flex items-center space-x-2 transition-colors
                  ${active ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}
                `}
              >
                <Link to={item.path}>
                  <IconComponent className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.name}</span>
                  {active && (
                    <Badge variant="secondary" className="ml-1 h-4 px-1 text-xs">
                      •
                    </Badge>
                  )}
                </Link>
              </Button>
            );
          })}
        </nav>

        {/* User Menu */}
        <div className="flex items-center space-x-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                <div className="h-6 w-6 bg-primary rounded-full flex items-center justify-center">
                  <User className="h-3 w-3 text-primary-foreground" />
                </div>
                <span className="hidden md:inline text-sm">{user.name}</span>
                <Badge variant="outline" className="text-xs">
                  {user.role}
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem className="flex flex-col items-start">
                <div className="font-medium">{user.name}</div>
                <div className="text-xs text-muted-foreground">{user.email}</div>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/settings" className="flex items-center">
                  <Settings className="mr-2 h-4 w-4" />
                  Configurações
                </Link>
              </DropdownMenuItem>
              {(user.role === 'superadmin' || user.role === 'admin') && (
                <DropdownMenuItem asChild>
                  <Link to="/admin" className="flex items-center">
                    <Shield className="mr-2 h-4 w-4" />
                    Administração
                  </Link>
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600">
                <LogOut className="mr-2 h-4 w-4" />
                Sair
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default TopNavigationMenu;