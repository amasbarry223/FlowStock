'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/auth-store';
import { PermissionModule, rolePermissions } from '@/lib/permissions';
import {
  BarChart3,
  Package,
  Warehouse,
  ShoppingCart,
  Truck,
  Users,
  TrendingUp,
  UserCog,
  Settings,
  FileText,
  ChevronDown,
  LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { useRole } from '@/hooks/use-permissions';

interface MenuItem {
  id: string;
  icon: any;
  label: string;
  path: string;
  adminOnly?: boolean;
}

const menuItems: MenuItem[] = [
  {
    id: 'dashboard',
    icon: BarChart3,
    label: 'Dashboard',
    path: '/'
  },
  {
    id: 'products',
    icon: Package,
    label: 'Produits',
    path: '/products'
  },
  {
    id: 'stock',
    icon: Warehouse,
    label: 'Stock',
    path: '/stock'
  },
  {
    id: 'orders',
    icon: ShoppingCart,
    label: 'Commandes',
    path: '/orders'
  },
  {
    id: 'suppliers',
    icon: Truck,
    label: 'Fournisseurs',
    path: '/suppliers'
  },
  {
    id: 'clients',
    icon: Users,
    label: 'Clients',
    path: '/clients'
  },
  {
    id: 'reports',
    icon: TrendingUp,
    label: 'Rapports',
    path: '/reports'
  },
  {
    id: 'users',
    icon: UserCog,
    label: 'Utilisateurs',
    path: '/users',
    adminOnly: true
  },
  {
    id: 'settings',
    icon: Settings,
    label: 'Paramètres',
    path: '/settings',
    adminOnly: true
  },
  {
    id: 'logs',
    icon: FileText,
    label: 'Logs & Audit',
    path: '/logs',
    adminOnly: true
  }
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const role = useRole();

  if (!user) return null;

  const permissions = rolePermissions[role || 'VIEWER'];

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const filteredMenuItems = menuItems.filter(item => {
    const permissionKey = item.id as PermissionModule;

    return permissions[permissionKey]?.view;
  });

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Package className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Gstock</h1>
            <p className="text-xs text-slate-500">Gestion de Stock</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {filteredMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.path;

          return (
            <button
              key={item.id}
              onClick={() => router.push(item.path)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all group',
                isActive
                  ? 'bg-primary-50 text-primary-600 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50'
              )}
            >
              <Icon className={cn(
                'h-5 w-5 transition-colors',
                isActive ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-600'
              )} />
              <span className="flex-1 text-left">{item.label}</span>
              {item.adminOnly && (
                <Badge variant="destructive" className="ml-auto text-xs px-2 py-0.5">
                  Admin
                </Badge>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-slate-50 transition-all"
        >
          <LogOut className="h-5 w-5 text-slate-400" />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  );
}
