import { useAuthStore } from '@/lib/auth-store';
import { usePermission as baseUsePermission, PermissionModule, PermissionAction } from '@/lib/permissions';

export function usePermission(module: PermissionModule, action: PermissionAction = 'view'): boolean {
  const { user } = useAuthStore();
  return baseUsePermission(user?.role, module, action);
}

export function useRole() {
  const { user } = useAuthStore();
  return user?.role;
}

export function useCanCreate(module: PermissionModule): boolean {
  return usePermission(module, 'create');
}

export function useCanEdit(module: PermissionModule): boolean {
  return usePermission(module, 'edit');
}

export function useCanDelete(module: PermissionModule): boolean {
  return usePermission(module, 'delete');
}

export function useCanManage(module: PermissionModule): boolean {
  return usePermission(module, 'manage');
}

export function useCanExport(module: PermissionModule): boolean {
  return usePermission(module, 'export');
}
