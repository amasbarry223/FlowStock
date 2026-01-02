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
import { useCanManage } from '@/hooks/use-permissions';
import { Search, ArrowUp, ArrowDown, Package, Plus } from 'lucide-react';
import { StockMovementModal } from '@/components/modals/stock-movement-modal';

const initialStockMovements = [
  { id: 1, date: '02/01/2025 14:32', product: 'Laptop Pro 15"', type: 'Sortie', quantity: -2, reference: 'CMD-001', user: 'Jean D.' },
  { id: 2, date: '02/01/2025 14:28', product: 'Smartphone X', type: 'Entrée', quantity: 50, reference: 'LIV-045', user: 'Marie M.' },
  { id: 3, date: '02/01/2025 14:15', product: 'Tablet Air 10"', type: 'Sortie', quantity: -5, reference: 'CMD-002', user: 'Pierre D.' },
  { id: 4, date: '02/01/2025 13:45', product: 'Headphones Pro', type: 'Entrée', quantity: 30, reference: 'LIV-046', user: 'Jean D.' },
  { id: 5, date: '02/01/2025 13:30', product: 'Charger USB-C', type: 'Sortie', quantity: -10, reference: 'CMD-003', user: 'Sophie B.' },
  { id: 6, date: '02/01/2025 11:20', product: 'Keyboard Mechanical', type: 'Entrée', quantity: 20, reference: 'LIV-047', user: 'Marie M.' },
  { id: 7, date: '02/01/2025 10:15', product: 'Mouse Wireless', type: 'Sortie', quantity: -8, reference: 'CMD-004', user: 'Pierre D.' },
  { id: 8, date: '01/01/2025 16:45', product: 'Monitor 27"', type: 'Entrée', quantity: 15, reference: 'LIV-048', user: 'Jean D.' },
];

const productsForStock = [
  { id: 1, ref: 'LP-001', name: 'Laptop Pro 15"', stock: 25 },
  { id: 2, ref: 'SM-023', name: 'Smartphone X', stock: 50 },
  { id: 3, ref: 'TB-045', name: 'Tablet Air 10"', stock: 5 },
  { id: 4, ref: 'HD-078', name: 'Headphones Pro', stock: 30 },
  { id: 5, ref: 'CH-102', name: 'Charger USB-C', stock: 100 },
  { id: 6, ref: 'KB-156', name: 'Keyboard Mechanical', stock: 20 },
  { id: 7, ref: 'MS-189', name: 'Mouse Wireless', stock: 45 },
  { id: 8, ref: 'MN-201', name: 'Monitor 27"', stock: 15 },
];

export default function StockPage() {
  const [movements, setMovements] = useState(initialStockMovements);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [isStockModalOpen, setIsStockModalOpen] = useState(false);

  const canManage = useCanManage('stock');

  const filteredMovements = movements.filter(movement => {
    const matchesSearch = movement.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         movement.reference.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || movement.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const totalStock = movements.reduce((acc, m) => acc + m.quantity, 0);
  const totalEntries = movements.filter(m => m.type === 'Entrée').reduce((acc, m) => acc + m.quantity, 0);
  const totalExits = Math.abs(movements.filter(m => m.type === 'Sortie').reduce((acc, m) => acc + m.quantity, 0));

  const handleSaveMovement = (movementData: any) => {
    const newMovement = {
      ...movementData,
      id: movements.length + 1,
      date: new Date().toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      user: 'Utilisateur actuel'
    };
    setMovements([newMovement, ...movements]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestion du Stock</h1>
          <p className="text-slate-500 mt-1">Suivi des mouvements et inventaires</p>
        </div>

        {canManage && (
          <Button onClick={() => setIsStockModalOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Nouveau Mouvement
          </Button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Variation Totale</p>
              <p className={`text-2xl font-bold ${totalStock >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {totalStock >= 0 ? '+' : ''}{totalStock}
              </p>
            </div>
            <Package className="w-8 h-8 text-slate-400" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Entrées</p>
              <p className="text-2xl font-bold text-green-600">+{totalEntries}</p>
            </div>
            <ArrowUp className="w-8 h-8 text-green-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Sorties</p>
              <p className="text-2xl font-bold text-red-600">-{totalExits}</p>
            </div>
            <ArrowDown className="w-8 h-8 text-red-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Mouvements</p>
              <p className="text-2xl font-bold text-slate-900">{movements.length}</p>
            </div>
            <Search className="w-8 h-8 text-slate-400" />
          </div>
        </Card>
      </div>

      {/* Stock Movements Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle>Mouvements de Stock</CardTitle>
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
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous</SelectItem>
                  <SelectItem value="Entrée">Entrées</SelectItem>
                  <SelectItem value="Sortie">Sorties</SelectItem>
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
                  <TableHead>Date/Heure</TableHead>
                  <TableHead>Produit</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Quantité</TableHead>
                  <TableHead>Référence</TableHead>
                  <TableHead>Utilisateur</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMovements.map((movement) => (
                  <TableRow key={movement.id}>
                    <TableCell className="text-sm text-slate-500">{movement.date}</TableCell>
                    <TableCell className="font-medium">{movement.product}</TableCell>
                    <TableCell>
                      <Badge
                        variant={movement.type === 'Entrée' ? 'default' : 'secondary'}
                        className={
                          movement.type === 'Entrée' ? 'bg-green-100 text-green-600 hover:bg-green-200' : 'bg-red-100 text-red-600 hover:bg-red-200'
                        }
                      >
                        {movement.type}
                      </Badge>
                    </TableCell>
                    <TableCell className={`text-right font-semibold ${
                      movement.type === 'Entrée' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {movement.quantity > 0 ? '+' : ''}{movement.quantity}
                    </TableCell>
                    <TableCell className="font-mono text-sm">{movement.reference}</TableCell>
                    <TableCell>{movement.user}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Stock Movement Modal */}
      <StockMovementModal
        open={isStockModalOpen}
        onOpenChange={setIsStockModalOpen}
        products={productsForStock}
        onSave={handleSaveMovement}
      />
    </div>
  );
}
