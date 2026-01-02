'use client';

import { useAuthStore } from '@/lib/auth-store';
import { useRole } from '@/hooks/use-permissions';
import { Bell, Search, ChevronDown, User } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useRouter } from 'next/navigation';

export function Navbar() {
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const role = useRole();

  if (!user) return null;

  const getRoleBadge = () => {
    switch (role) {
      case 'ADMIN':
        return {
          emoji: '🔴',
          label: 'Admin',
          className: 'bg-red-100 text-red-600 hover:bg-red-200'
        };
      case 'MANAGER':
        return {
          emoji: '🟠',
          label: 'Gestionnaire',
          className: 'bg-orange-100 text-orange-600 hover:bg-orange-200'
        };
      case 'SELLER':
        return {
          emoji: '🟢',
          label: 'Vendeur',
          className: 'bg-green-100 text-green-600 hover:bg-green-200'
        };
      case 'VIEWER':
        return {
          emoji: '🔵',
          label: 'Consultation',
          className: 'bg-blue-100 text-blue-600 hover:bg-blue-200'
        };
      default:
        return {
          emoji: '⚪',
          label: 'Inconnu',
          className: 'bg-slate-100 text-slate-600'
        };
    }
  };

  const roleBadge = getRoleBadge();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <nav className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-10">
      {/* Search Bar */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            type="search"
            placeholder="Rechercher..."
            className="pl-10 h-9 w-full max-w-md"
          />
        </div>
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          className="relative text-slate-600 hover:text-slate-900"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
        </Button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-3 cursor-pointer hover:bg-slate-50 rounded-lg p-2 transition-colors">
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {user.firstName[0]}{user.lastName[0]}
                </AvatarFallback>
              </Avatar>
              <div className="text-left">
                <p className="text-sm font-medium text-slate-900">
                  {user.firstName} {user.lastName}
                </p>
                <Badge
                  variant="secondary"
                  className={`text-xs ${roleBadge.className} border-0`}
                >
                  {roleBadge.emoji} {roleBadge.label}
                </Badge>
              </div>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user.firstName} {user.lastName}</p>
                <p className="text-xs leading-none text-slate-500">{user.email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Mon profil</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              Paramètres
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleLogout}
              className="text-destructive focus:text-destructive"
            >
              Se déconnecter
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}
