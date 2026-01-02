'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCanCreate, useCanEdit } from '@/hooks/use-permissions';
import { Search, Plus, Eye, Package, DollarSign, Clock, CheckCircle } from 'lucide-react';
import { OrderModal } from '@/components/modals/order-modal';
import { DeleteConfirmDialog } from '@/components/modals/delete-confirm-dialog';
import { toast } from 'sonner';

const initialOrders = [
  { id: 1, orderNumber: 'CMD-001', client: 'Martin Dupont', date: '02/01/2025', amount: 2450, status: 'En cours', items: 5 },
  { id: 2, orderNumber: 'CMD-002', client: 'Sophie Martin', date: '02/01/2025', amount: 1890, status: 'Livré', items: 3 },
  { id: 3, orderNumber: 'CMD-003', client: 'Pierre Bernard', date: '02/01/2025', amount: 3200, status: 'En préparation', items: 8 },
  { id: 4, orderNumber: 'CMD-004', client: 'Marie Dubois', date: '01/01/2025', amount: 950, status: 'Livré', items: 2 },
  { id: 5, orderNumber: 'CMD-005', client: 'Jean Moreau', date: '01/01/2025', amount: 4500, status: 'En cours', items: 12 },
  { id: 6, orderNumber: 'CMD-006', client: 'Claire Lefebvre', date: '01/01/2025', amount: 1780, status: 'Annulé', items: 4 },
  { id: 7, orderNumber: 'CMD-007', client: 'Philippe Petit', date: '01/01/2025', amount: 650, status: 'Livré', items: 1 },
  { id: 8, orderNumber: 'CMD-008', client: 'Isabelle Durand', date: '31/12/2024', amount: 2150, status: 'En cours', items: 6 },
];

const productsForOrders = [
  { id: 1, ref: 'LP-001', name: 'Laptop Pro 15"', price: 1299 },
  { id: 2, ref: 'SM-023', name: 'Smartphone X', price: 799 },
  { id: 3, ref: 'TB-045', name: 'Tablet Air 10"', price: 549 },
  { id: 4, ref: 'HD-078', name: 'Headphones Pro', price: 299 },
  { id: 5, ref: 'CH-102', name: 'Charger USB-C', price: 49 },
];

const clientsForOrders = [
  { id: 1, name: 'Martin Dupont', company: 'TechCorp' },
  { id: 2, name: 'Sophie Martin', company: 'DesignStudio' },
  { id: 3, name: 'Pierre Bernard', company: 'InnovateLab' },
  { id: 4, name: 'Marie Dubois', company: 'StartupXYZ' },
  { id: 5, name: 'Jean Moreau', company: 'DigitalAgency' },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState(initialOrders);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [isDeleting, setIsDeleting] = useState(false);

  const canCreate = useCanCreate('orders');
  const canEdit = useCanEdit('orders');

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalAmount = orders.reduce((acc, o) => acc + o.amount, 0);
  const pendingOrders = orders.filter(o => o.status === 'En cours' || o.status === 'En préparation').length;
  const completedOrders = orders.filter(o => o.status === 'Livré').length;

  const handleCreateOrder = () => {
    setSelectedOrder(null);
    setModalMode('create');
    setIsOrderModalOpen(true);
  };

  const handleEditOrder = (order: any) => {
    setSelectedOrder(order);
    setModalMode('edit');
    setIsOrderModalOpen(true);
  };

  const handleDeleteOrder = (order: any) => {
    setSelectedOrder(order);
    setIsDeleteDialogOpen(true);
  };

  const handleSaveOrder = (orderData: any) => {
    if (modalMode === 'create') {
      const newOrder = {
        ...orderData,
        id: orders.length + 1,
        date: new Date().toLocaleDateString('fr-FR')
      };
      setOrders([newOrder, ...orders]);
    } else {
      setOrders(orders.map(o =>
        o.id === selectedOrder.id
          ? { ...o, ...orderData }
          : o
      ));
    }
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setOrders(orders.filter(o => o.id !== selectedOrder.id));
    setIsDeleting(false);
    toast.success(`Commande "${selectedOrder.orderNumber}" supprimée avec succès`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestion des Commandes</h1>
          <p className="text-slate-500 mt-1">{orders.length} commandes au total</p>
        </div>

        {canCreate && (
          <Button onClick={handleCreateOrder} className="gap-2">
            <Plus className="w-4 h-4" />
            Nouvelle Commande
          </Button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total CA</p>
              <p className="text-2xl font-bold text-slate-900">{totalAmount.toLocaleString()} €</p>
            </div>
            <DollarSign className="w-8 h-8 text-green-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">En Attente</p>
              <p className="text-2xl font-bold text-orange-600">{pendingOrders}</p>
            </div>
            <Clock className="w-8 h-8 text-orange-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Livré</p>
              <p className="text-2xl font-bold text-green-600">{completedOrders}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Panier Moyen</p>
              <p className="text-2xl font-bold text-slate-900">{Math.round(totalAmount / orders.length)} €</p>
            </div>
            <Package className="w-8 h-8 text-blue-500" />
          </div>
        </Card>
      </div>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle>Liste des Commandes</CardTitle>
            <div className="flex gap-3">
              <div className="relative flex-1 sm:flex-none">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Rechercher..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-full sm:w-64"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous</SelectItem>
                  <SelectItem value="En cours">En cours</SelectItem>
                  <SelectItem value="En préparation">En préparation</SelectItem>
                  <SelectItem value="Livré">Livré</SelectItem>
                  <SelectItem value="Annulé">Annulé</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Commande</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Montant</TableHead>
                  <TableHead className="text-right">Articles</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="w-[70px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.orderNumber}</TableCell>
                    <TableCell>{order.client}</TableCell>
                    <TableCell className="text-sm text-slate-500">{order.date}</TableCell>
                    <TableCell className="text-right font-semibold">{order.amount.toLocaleString()} €</TableCell>
                    <TableCell className="text-right">{order.items}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          order.status === 'Livré' ? 'default' :
                          order.status === 'En cours' ? 'secondary' :
                          order.status === 'Annulé' ? 'destructive' :
                          'outline'
                        }
                      >
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => toast.info(`Détails : ${order.orderNumber}`)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        {canEdit && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleEditOrder(order)}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Modals */}
      <OrderModal
        open={isOrderModalOpen}
        onOpenChange={setIsOrderModalOpen}
        order={selectedOrder}
        products={productsForOrders}
        clients={clientsForOrders}
        onSave={handleSaveOrder}
        mode={modalMode}
      />

      <DeleteConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={handleConfirmDelete}
        title="Supprimer la Commande"
        description="Êtes-vous sûr de vouloir supprimer cette commande ? Cette action est irréversible."
        itemName={selectedOrder?.orderNumber}
        isLoading={isDeleting}
      />
    </div>
  );
}
