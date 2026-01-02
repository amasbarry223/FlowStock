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
import { useRole } from '@/hooks/use-permissions';
import { Search, FileText, Download, Filter } from 'lucide-react';

const logs = [
  { id: 1, timestamp: '02/01/2025 14:32', user: 'Jean Dupont', action: 'Produit créé', details: 'LP-001 - Laptop Pro 15"', ip: '192.168.1.10' },
  { id: 2, timestamp: '02/01/2025 14:28', user: 'Marie Martin', action: 'Stock ajusté', details: '+50 Smartphone X', ip: '192.168.1.15' },
  { id: 3, timestamp: '02/01/2025 14:15', user: 'Pierre Dubois', action: 'Connexion', details: 'Success', ip: '192.168.1.20' },
  { id: 4, timestamp: '02/01/2025 13:45', user: 'Jean Dupont', action: 'Utilisateur modifié', details: 'Role: MANAGER → ADMIN', ip: '192.168.1.10' },
  { id: 5, timestamp: '02/01/2025 13:30', user: 'Sophie Bernard', action: 'Commande créée', details: 'CMD-005 - 4500€', ip: '192.168.1.25' },
  { id: 6, timestamp: '02/01/2025 13:15', user: 'Marie Martin', action: 'Rapport exporté', details: 'ventes_janvier.xlsx', ip: '192.168.1.15' },
  { id: 7, timestamp: '02/01/2025 12:45', user: 'Pierre Dubois', action: 'Déconnexion', details: 'Session terminée', ip: '192.168.1.20' },
  { id: 8, timestamp: '02/01/2025 12:30', user: 'Jean Dupont', action: 'Paramètres modifiés', details: 'Alerte email activée', ip: '192.168.1.10' },
  { id: 9, timestamp: '02/01/2025 11:15', user: 'Sophie Bernard', action: 'Fournisseur modifié', details: 'TechSolutions France', ip: '192.168.1.25' },
  { id: 10, timestamp: '02/01/2025 10:45', user: 'Marie Martin', action: 'Client créé', details: 'Claire Lefebvre', ip: '192.168.1.15' },
  { id: 11, timestamp: '02/01/2025 10:30', user: 'Pierre Dubois', action: 'Connexion', details: 'Success', ip: '192.168.1.20' },
  { id: 12, timestamp: '02/01/2025 09:15', user: 'Jean Dupont', action: 'Erreur système', details: 'Erreur 500: Database timeout', ip: '192.168.1.10' },
];

export default function LogsPage() {
  const currentRole = useRole();

  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState('all');
  const [userFilter, setUserFilter] = useState('all');

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.details.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAction = actionFilter === 'all' ||
                         (actionFilter === 'Connexion' && (log.action === 'Connexion' || log.action === 'Déconnexion')) ||
                         log.action === actionFilter;
    const matchesUser = userFilter === 'all' || log.user === userFilter;
    return matchesSearch && matchesAction && matchesUser;
  });

  const uniqueUsers = Array.from(new Set(logs.map(log => log.user)));
  const todayLogs = logs.filter(log => log.timestamp.startsWith('02/01')).length;
  const errorCount = logs.filter(log => log.action === 'Erreur système').length;

  if (currentRole !== 'ADMIN') {
    return (
      <div className="flex items-center justify-center h-96">
        <Card className="p-8 text-center">
          <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-slate-900">Accès Non Autorisé</h2>
          <p className="text-slate-500 mt-2">Cette page est réservée aux administrateurs.</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Logs & Audit Trail</h1>
          <p className="text-slate-500 mt-1">Historique des actions et événements système</p>
        </div>

        <Button className="gap-2">
          <Download className="w-4 h-4" />
          Exporter
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Logs</p>
              <p className="text-2xl font-bold text-slate-900">{logs.length}</p>
            </div>
            <FileText className="w-8 h-8 text-blue-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Aujourd'hui</p>
              <p className="text-2xl font-bold text-green-600">{todayLogs}</p>
            </div>
            <FileText className="w-8 h-8 text-green-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Utilisateurs Actifs</p>
              <p className="text-2xl font-bold text-purple-600">{uniqueUsers.length}</p>
            </div>
            <Filter className="w-8 h-8 text-purple-500" />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Erreurs</p>
              <p className="text-2xl font-bold text-red-600">{errorCount}</p>
            </div>
            <FileText className="w-8 h-8 text-red-500" />
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Rechercher..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={actionFilter} onValueChange={setActionFilter}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Action" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les actions</SelectItem>
              <SelectItem value="Connexion">Connexions</SelectItem>
              <SelectItem value="Produit créé">Produits</SelectItem>
              <SelectItem value="Stock ajusté">Stock</SelectItem>
              <SelectItem value="Commande créée">Commandes</SelectItem>
              <SelectItem value="Erreur système">Erreurs</SelectItem>
              <SelectItem value="Utilisateur modifié">Utilisateurs</SelectItem>
              <SelectItem value="Paramètres modifiés">Paramètres</SelectItem>
            </SelectContent>
          </Select>
          <Select value={userFilter} onValueChange={setUserFilter}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Utilisateur" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les utilisateurs</SelectItem>
              {uniqueUsers.map((user) => (
                <SelectItem key={user} value={user}>{user}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Logs Table */}
      <Card>
        <CardHeader>
          <CardTitle>Journal d'Activité</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date/Heure</TableHead>
                  <TableHead>Utilisateur</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Détails</TableHead>
                  <TableHead>Adresse IP</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.map((log) => {
                  const getActionBadge = () => {
                    if (log.action === 'Erreur système') {
                      return <Badge variant="destructive">{log.action}</Badge>;
                    }
                    if (log.action === 'Connexion' || log.action === 'Déconnexion') {
                      return <Badge variant="outline" className="bg-blue-50 text-blue-600 hover:bg-blue-100">{log.action}</Badge>;
                    }
                    if (log.action === 'Produit créé' || log.action === 'Client créé' || log.action === 'Commande créée') {
                      return <Badge variant="default" className="bg-green-100 text-green-600 hover:bg-green-200">{log.action}</Badge>;
                    }
                    if (log.action === 'Utilisateur modifié' || log.action === 'Paramètres modifiés') {
                      return <Badge variant="secondary" className="bg-orange-100 text-orange-600 hover:bg-orange-200">{log.action}</Badge>;
                    }
                    return <Badge variant="outline">{log.action}</Badge>;
                  };

                  return (
                    <TableRow key={log.id}>
                      <TableCell className="font-mono text-sm">{log.timestamp}</TableCell>
                      <TableCell className="font-medium">{log.user}</TableCell>
                      <TableCell>{getActionBadge()}</TableCell>
                      <TableCell className="text-sm text-slate-600">{log.details}</TableCell>
                      <TableCell className="font-mono text-xs text-slate-500">{log.ip}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
