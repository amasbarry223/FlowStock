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
import { Search, Plus, Mail, Phone, MapPin, ShoppingCart, TrendingUp, Edit, Trash2 } from 'lucide-react';
import { ClientModal } from '@/components/modals/client-modal';
import { DeleteConfirmDialog } from '@/components/modals/delete-confirm-dialog';
import { toast } from 'sonner';

const clients = [
  { id: 1, name: 'Martin Dupont', company: 'TechCorp', email: 'martin@techcorp.com', phone: '06 12 34 56 78', city: 'Paris', orders: 15, totalSpent: 24500, status: 'Actif' },
  { id: 2, name: 'Sophie Martin', company: 'DesignStudio', email: 'sophie@designstudio.com', phone: '06 98 76 54 32', city: 'Lyon', orders: 8, totalSpent: 12800, status: 'Actif' },
  { id: 3, name: 'Pierre Bernard', company: 'InnovateLab', email: 'pierre@innovatelab.com', phone: '06 55 44 33 22', city: 'Marseille', orders: 22, totalSpent: 38900, status: 'Actif' },
  { id: 4, name: 'Marie Dubois', company: 'StartupXYZ', email: 'marie@startupxyz.com', phone: '06 11 22 33 44', city: 'Toulouse', orders: 5, totalSpent: 7200, status: 'Actif' },
  { id: 5, name: 'Jean Moreau', company: 'DigitalAgency', email: 'jean@digitalagency.com', phone: '06 99 88 77 66', city: 'Nice', orders: 12, totalSpent: 18500, status: 'Inactif' },
  { id: 6, name: 'Claire Lefebvre', company: 'MediaGroup', email: 'claire@mediagroup.com', phone: '06 77 66 55 44', city: 'Nantes', orders: 3, totalSpent: 4500, status: 'Actif' },
];

export default function ClientsPage() {
  const [clientsList, setClients] = useState(clients);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<any>(null);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [isDeleting, setIsDeleting] = useState(false);

  const canCreate = useCanCreate('clients');
  const canEdit = useCanEdit('clients');

  const filteredClients = clientsList.filter(client =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeClients = clientsList.filter(c => c.status === 'Actif').length;
  const totalRevenue = clientsList.reduce((acc, c) => acc + c.totalSpent, 0);
  const avgSpent = Math.round(totalRevenue / clientsList.length);

  const handleCreateClient = () => {
    setSelectedClient(null);
    setModalMode('create');
    setIsModalOpen(true);
  };

  const handleEditClient = (client: any) => {
    setSelectedClient(client);
    setModalMode('edit');
    setIsModalOpen(true);
  };

  const handleDeleteClient = (client: any) => {
    setSelectedClient(client);
    setIsDeleteDialogOpen(true);
  };

  const handleSaveClient = (clientData: any) => {
    if (modalMode === 'create') {
      const newClient = {
        ...clientData,
        id: clientsList.length + 1,
        orders: 0,
        totalSpent: 0
      };
      setClients([...clientsList, newClient]);
    } else {
      setClients(clientsList.map(c =>
        c.id === selectedClient.id
          ? { ...c, ...clientData }
          : c
      ));
    }
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setClients(clientsList.filter(c => c.id !== selectedClient.id));
    setIsDeleting(false);
    toast.success(`Client "${selectedClient.name}" supprimé avec succès`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestion des Clients</h1>
          <p className="text-slate-500 mt-1">{clientsList.length} clients enregistrés</p>
        </div>

        {canCreate && (
          <Button onClick={handleCreateClient} className="gap-2">
            <Plus className="w-4 h-4" />
            Nouveau Client
          </Button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Clients</p>
              <p className="text-2xl font-bold text-slate-900">{clientsList.length}</p>
            </div>
            <ShoppingCart className="w-8 h-8 text-blue-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Clients Actifs</p>
              <p className="text-2xl font-bold text-green-600">{activeClients}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">CA Total</p>
              <p className="text-2xl font-bold text-slate-900">{totalRevenue.toLocaleString()} €</p>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Panier Moyen</p>
              <p className="text-2xl font-bold text-slate-900">{avgSpent.toLocaleString()} €</p>
            </div>
            <ShoppingCart className="w-8 h-8 text-orange-500" />
          </div>
        </Card>
      </div>

      {/* Clients Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle>Liste des Clients</CardTitle>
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
                  <TableHead>Entreprise</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Téléphone</TableHead>
                  <TableHead>Ville</TableHead>
                  <TableHead className="text-right">Commandes</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="w-[70px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClients.map((client) => (
                  <TableRow key={client.id}>
                    <TableCell className="font-medium">{client.name}</TableCell>
                    <TableCell>{client.company}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Mail className="w-3 h-3 text-slate-400" />
                        <span className="text-sm">{client.email}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3 h-3 text-slate-400" />
                        <span className="text-sm">{client.phone}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {client.city}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">{client.orders}</TableCell>
                    <TableCell className="text-right font-semibold">{client.totalSpent.toLocaleString()} €</TableCell>
                    <TableCell>
                      <Badge
                        variant={client.status === 'Actif' ? 'default' : 'secondary'}
                      >
                        {client.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {canEdit && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleEditClient(client)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        )}
                        {canEdit && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => handleDeleteClient(client)}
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
      <ClientModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        client={selectedClient}
        onSave={handleSaveClient}
        mode={modalMode}
      />

      <DeleteConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={handleConfirmDelete}
        title="Supprimer le Client"
        description="Êtes-vous sûr de vouloir supprimer ce client ? Cette action est irréversible."
        itemName={selectedClient?.name}
        isLoading={isDeleting}
      />
    </div>
  );
}
