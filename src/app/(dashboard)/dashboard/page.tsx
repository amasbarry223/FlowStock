'use client';

import { useAuthStore } from '@/lib/auth-store';
import { useRole } from '@/hooks/use-permissions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Package, AlertTriangle, TrendingUp, ShoppingCart, Users, Activity, Database } from 'lucide-react';

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6'];

export default function DashboardPage() {
  const { user } = useAuthStore();
  const role = useRole();

  if (!user) return null;

  const isAdmin = role === 'ADMIN';
  const isSeller = role === 'SELLER';

  // Mock data
  const stockData = [
    { name: 'Jan', valeur: 120, movements: 45 },
    { name: 'Fév', valeur: 132, movements: 52 },
    { name: 'Mar', valeur: 125, movements: 48 },
    { name: 'Avr', valeur: 140, movements: 61 },
    { name: 'Mai', valeur: 135, movements: 55 },
    { name: 'Juin', valeur: 150, movements: 70 }
  ];

  const categoryData = [
    { name: 'Électronique', value: 35 },
    { name: 'Vêtements', value: 25 },
    { name: 'Alimentaire', value: 20 },
    { name: 'Maison', value: 12 },
    { name: 'Autres', value: 8 }
  ];

  const salesData = [
    { day: 'Lun', sales: 1200, orders: 5 },
    { day: 'Mar', sales: 1800, orders: 8 },
    { day: 'Mer', sales: 950, orders: 4 },
    { day: 'Jeu', sales: 2200, orders: 10 },
    { day: 'Ven', sales: 2800, orders: 12 },
    { day: 'Sam', sales: 3200, orders: 15 },
    { day: 'Dim', sales: 1500, orders: 7 }
  ];

  const lowStockProducts = [
    { ref: 'LP-001', name: 'Laptop Pro', stock: 3, min: 10 },
    { ref: 'SM-023', name: 'Smartphone X', stock: 5, min: 15 },
    { ref: 'TB-045', name: 'Tablet Air', stock: 7, min: 12 },
    { ref: 'HD-078', name: 'Headphones', stock: 2, min: 20 },
    { ref: 'CH-102', name: 'Charger USB-C', stock: 4, min: 25 }
  ];

  const recentMovements = [
    { date: '02/01 14:32', product: 'Laptop Pro', type: 'Sortie', qty: '-2', user: 'Jean D.' },
    { date: '02/01 14:28', product: 'Smartphone X', type: 'Entrée', qty: '+50', user: 'Marie M.' },
    { date: '02/01 14:15', product: 'Tablet Air', type: 'Sortie', qty: '-5', user: 'Pierre D.' },
    { date: '02/01 13:45', product: 'Headphones', type: 'Entrée', qty: '+30', user: 'Jean D.' },
    { date: '02/01 13:30', product: 'Charger USB-C', type: 'Sortie', qty: '-10', user: 'Sophie B.' }
  ];

  const recentOrders = [
    { id: 'CMD-001', client: 'Martin Dupont', amount: 2450, status: 'En cours' },
    { id: 'CMD-002', client: 'Sophie Martin', amount: 1890, status: 'Livré' },
    { id: 'CMD-003', client: 'Pierre Bernard', amount: 3200, status: 'En préparation' },
    { id: 'CMD-004', client: 'Marie Dubois', amount: 950, status: 'Livré' },
    { id: 'CMD-005', client: 'Jean Moreau', amount: 4500, status: 'En cours' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Bienvenue, {user.firstName} {user.lastName}
        </h1>
        <p className="text-slate-500 mt-1">
          Vue {isAdmin ? 'complète' : isSeller ? 'vendeur' : 'consultation'}
          <Badge className="ml-2" variant="secondary">
            {role === 'ADMIN' ? '🔴 Admin' : role === 'MANAGER' ? '🟠 Gestionnaire' : role === 'SELLER' ? '🟢 Vendeur' : '🔵 Consultation'}
          </Badge>
        </p>
      </div>

      {/* KPI Cards */}
      {isAdmin ? (
        // Admin KPI Cards - 4 cards
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Valeur Stock</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">125,000 €</p>
                <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +5.2% ce mois
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Produits Total</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">1,247</p>
                <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +12 nouvelles
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Database className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Alertes Stock</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">15</p>
                <p className="text-xs text-red-600 mt-2 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  -3 depuis hier
                </p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">CA du Mois</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">45,000 €</p>
                <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +8.5% vs N-1
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </Card>
        </div>
      ) : (
        // Seller KPI Cards - 3 cards
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Ventes Jour</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">2,450 €</p>
                <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +12% vs hier
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Commandes en cours</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">8</p>
                <p className="text-xs text-slate-500 mt-2">À traiter</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Clients Actifs</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">42</p>
                <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                  <Activity className="w-3 h-3" />
                  +3 cette semaine
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Charts */}
      {isAdmin ? (
        // Admin Charts - 2 columns
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <CardHeader>
              <CardTitle>Évolution du Stock</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={stockData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="valeur" stroke="#3b82f6" strokeWidth={2} name="Valeur (K€)" />
                  <Line type="monotone" dataKey="movements" stroke="#ef4444" strokeWidth={2} name="Mouvements" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="p-6">
            <CardHeader>
              <CardTitle>Répartition par Catégorie</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      ) : (
        // Seller Charts - 1 chart
        <div className="grid grid-cols-1 gap-6">
          <Card className="p-6">
            <CardHeader>
              <CardTitle>Mes Ventes du Mois</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="sales" fill="#3b82f6" name="Ventes (€)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Tables */}
      {isAdmin ? (
        // Admin Tables
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-500" />
                Produits à Faible Stock
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Référence</TableHead>
                    <TableHead>Produit</TableHead>
                    <TableHead className="text-right">Stock</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lowStockProducts.map((product) => (
                    <TableRow key={product.ref}>
                      <TableCell className="font-medium">{product.ref}</TableCell>
                      <TableCell>{product.name}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant={product.stock < product.min ? 'destructive' : 'default'}>
                          {product.stock} / {product.min}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="p-6">
            <CardHeader>
              <CardTitle>Derniers Mouvements</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date/Heure</TableHead>
                    <TableHead>Produit</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Qté</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentMovements.map((movement, index) => (
                    <TableRow key={index}>
                      <TableCell className="text-sm text-slate-500">{movement.date}</TableCell>
                      <TableCell className="font-medium">{movement.product}</TableCell>
                      <TableCell>
                        <Badge variant={movement.type === 'Entrée' ? 'default' : 'secondary'}>
                          {movement.type}
                        </Badge>
                      </TableCell>
                      <TableCell className={`text-right font-semibold ${
                        movement.qty.startsWith('+') ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {movement.qty}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      ) : (
        // Seller Table
        <Card className="p-6">
          <CardHeader>
            <CardTitle>Mes Dernières Commandes</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Commande</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead className="text-right">Montant</TableHead>
                  <TableHead>Statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.client}</TableCell>
                    <TableCell className="text-right font-semibold">{order.amount.toLocaleString()} €</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          order.status === 'Livré' ? 'default' :
                          order.status === 'En cours' ? 'secondary' : 'outline'
                        }
                      >
                        {order.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Admin-only Stats */}
      {isAdmin && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Utilisateurs Actifs</p>
                <p className="text-xl font-bold text-slate-900">12</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Transactions Aujourd'hui</p>
                <p className="text-xl font-bold text-slate-900">45</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Database className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Dernière Sauvegarde</p>
                <p className="text-xl font-bold text-slate-900">Il y a 2h</p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
