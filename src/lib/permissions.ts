import { UserRole } from '@/types/auth';

export type PermissionAction = 'view' | 'create' | 'edit' | 'delete' | 'manage' | 'export';

export interface ModulePermissions {
  view: boolean;
  create?: boolean;
  edit?: boolean;
  delete?: boolean;
  manage?: boolean;
  export?: boolean;
}

export interface RolePermissions {
  dashboard: ModulePermissions;
  products: ModulePermissions;
  stock: ModulePermissions;
  orders: ModulePermissions;
  suppliers: ModulePermissions;
  clients: ModulePermissions;
  reports: ModulePermissions;
  users: ModulePermissions;
  settings: ModulePermissions;
  logs: ModulePermissions;
}

export const rolePermissions: Record<UserRole, RolePermissions> = {
  ADMIN: {
    dashboard: { view: true },
    products: { view: true, create: true, edit: true, delete: true },
    stock: { view: true, manage: true },
    orders: { view: true, create: true, edit: true },
    suppliers: { view: true, create: true, edit: true },
    clients: { view: true, create: true, edit: true },
    reports: { view: true, export: true },
    users: { view: true, create: true, edit: true, delete: true },
    settings: { view: true, edit: true },
    logs: { view: true }
  },
  MANAGER: {
    dashboard: { view: true },
    products: { view: true, create: true, edit: true, delete: false },
    stock: { view: true, manage: true },
    orders: { view: true, create: true, edit: true },
    suppliers: { view: true, create: true, edit: true },
    clients: { view: true, create: true, edit: true },
    reports: { view: true, export: true },
    users: { view: false },
    settings: { view: false },
    logs: { view: false }
  },
  SELLER: {
    dashboard: { view: true },
    products: { view: true, create: false, edit: false, delete: false },
    stock: { view: true, manage: false },
    orders: { view: true, create: true, edit: false },
    suppliers: { view: false },
    clients: { view: true, create: true, edit: false },
    reports: { view: false },
    users: { view: false },
    settings: { view: false },
    logs: { view: false }
  },
  VIEWER: {
    dashboard: { view: true },
    products: { view: true, create: false, edit: false, delete: false },
    stock: { view: true, manage: false },
    orders: { view: true, create: false, edit: false },
    suppliers: { view: false },
    clients: { view: false },
    reports: { view: false },
    users: { view: false },
    settings: { view: false },
    logs: { view: false }
  }
};

export type PermissionModule = keyof RolePermissions;

export function usePermission(role: UserRole | undefined, module: PermissionModule, action: PermissionAction = 'view'): boolean {
  if (!role) return false;
  return rolePermissions[role]?.[module]?.[action] || false;
}
