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
import { useCanCreate, useCanEdit } from '@/hooks/use-permissions';
import { Search, Plus, MapPin, Phone, Mail, Truck, Star, Edit, Trash2 } from 'lucide-react';
import { SupplierModal } from '@/components/modals/supplier-modal';
import { DeleteConfirmDialog } from '@/components/modals/delete-confirm-dialog';
import { toast } from 'sonner';

const suppliers = [
  { id: 1, name: 'TechSolutions France', contact: 'Marc Leroy', email: 'contact@techsolutions.fr', phone: '01 23 45 67 89', address: 'Paris', rating: 4.5, status: 'Actif' },
  { id: 2, name: 'ElectroWorld GmbH', contact: 'Hans Muller', email: 'info@electroworld.de', phone: '+49 30 1234567', address: 'Berlin', rating: 4.8, status: 'Actif' },
  { id: 3, name: 'AsiaTech Import', contact: 'Li Wei', email: 'sales@asiatech.cn', phone: '+86 21 87654321', address: 'Shanghai', rating: 4.2, status: 'Actif' },
  { id: 4, name: 'Premium Components', contact: 'Sarah Johnson', email: 'orders@premiumco.com', phone: '+1 555 1234567', address: 'New York', rating: 4.7, status: 'Actif' },
  { id: 5, name: 'EuroParts Ltd', contact: 'Giovanni Rossi', email: 'info@europarts.it', phone: '+39 02 1234567', address: 'Milan', rating: 4.0, status: 'Inactif' },
  { id: 6, name: 'Digital Hardware SA', contact: 'Carlos Martinez', email: 'ventas@digitalhw.es', phone: '+34 91 87654321', address: 'Madrid', rating: 4.3, status: 'Actif' },
];

export default function SuppliersPage() {
  const [suppliersList, setSuppliers] = useState(suppliers);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<any>(null);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [isDeleting, setIsDeleting] = useState(false);

  const canCreate = useCanCreate('suppliers');
  const canEdit = useCanEdit('suppliers');

  const filteredSuppliers = suppliersList.filter(supplier =>
    supplier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    supplier.contact.toLowerCase().includes(searchQuery.toLowerCase()) ||
    supplier.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeSuppliers = suppliersList.filter(s => s.status === 'Actif').length;

  const handleCreateSupplier = () => {
    setSelectedSupplier(null);
    setModalMode('create');
    setIsModalOpen(true);
  };

  const handleEditSupplier = (supplier: any) => {
    setSelectedSupplier(supplier);
    setModalMode('edit');
    setIsModalOpen(true);
  };

  const handleDeleteSupplier = (supplier: any) => {
    setSelectedSupplier(supplier);
    setIsDeleteDialogOpen(true);
  };

  const handleSaveSupplier = (supplierData: any) => {
    if (modalMode === 'create') {
      const newSupplier = {
        ...supplierData,
        id: suppliersList.length + 1
      };
      setSuppliers([...suppliersList, newSupplier]);
    } else {
      setSuppliers(suppliersList.map(s =>
        s.id === selectedSupplier.id
          ? { ...s, ...supplierData }
          : s
      ));
    }
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setSuppliers(suppliersList.filter(s => s.id !== selectedSupplier.id));
    setIsDeleting(false);
    toast.success(`Fournisseur "${selectedSupplier.name}" supprimé avec succès`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestion des Fournisseurs</h1>
          <p className="text-slate-500 mt-1">{suppliersList.length} fournisseurs enregistrés</p>
        </div>

        {canCreate && (
          <Button onClick={handleCreateSupplier} className="gap-2">
            <Plus className="w-4 h-4" />
            Nouveau Fournisseur
          </Button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Fournisseurs</p>
              <p className="text-2xl font-bold text-slate-900">{suppliersList.length}</p>
            </div>
            <Truck className="w-8 h-8 text-blue-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Actifs</p>
              <p className="text-2xl font-bold text-green-600">{activeSuppliers}</p>
            </div>
            <Star className="w-8 h-8 text-green-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Inactifs</p>
              <p className="text-2xl font-bold text-slate-400">{suppliersList.length - activeSuppliers}</p>
            </div>
            <Truck className="w-8 h-8 text-slate-400" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Note Moyenne</p>
              <p className="text-2xl font-bold text-slate-900">
                {(suppliersList.reduce((acc, s) => acc + s.rating, 0) / suppliersList.length).toFixed(1)}
              </p>
            </div>
            <Star className="w-8 h-8 text-yellow-500" />
          </div>
        </Card>
      </div>

      {/* Suppliers Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle>Liste des Fournisseurs</CardTitle>
            <div className="relative flex-1 sm:flex-none">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-full sm:w-64"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Téléphone</TableHead>
                  <TableHead>Ville</TableHead>
                  <TableHead className="text-center">Note</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="w-[70px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSuppliers.map((supplier) => (
                  <TableRow key={supplier.id}>
                    <TableCell className="font-medium">{supplier.name}</TableCell>
                    <TableCell>{supplier.contact}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Mail className="w-3 h-3 text-slate-400" />
                        <span className="text-sm">{supplier.email}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3 h-3 text-slate-400" />
                        <span className="text-sm">{supplier.phone}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {supplier.address}
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{supplier.rating}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={supplier.status === 'Actif' ? 'default' : 'secondary'}
                      >
                        {supplier.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {canEdit && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleEditSupplier(supplier)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        )}
                        {canEdit && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => handleDeleteSupplier(supplier)}
                          >
                            <Trash2 className="w-4 h-4" />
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
      <SupplierModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        supplier={selectedSupplier}
        onSave={handleSaveSupplier}
        mode={modalMode}
      />

      <DeleteConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={handleConfirmDelete}
        title="Supprimer le Fournisseur"
        description="Êtes-vous sûr de vouloir supprimer ce fournisseur ? Cette action est irréversible."
        itemName={selectedSupplier?.name}
        isLoading={isDeleting}
      />
    </div>
  );
}
