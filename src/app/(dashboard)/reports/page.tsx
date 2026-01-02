'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCanExport } from '@/hooks/use-permissions';
import { Download, FileText, TrendingUp, BarChart3, Package, DollarSign, Users } from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6'];

const salesData = [
  { month: 'Jan', sales: 45000, orders: 120, products: 350 },
  { month: 'Fév', sales: 52000, orders: 135, products: 398 },
  { month: 'Mar', sales: 48000, orders: 125, products: 365 },
  { month: 'Avr', sales: 61000, orders: 148, products: 425 },
  { month: 'Mai', sales: 58000, orders: 140, products: 410 },
  { month: 'Juin', sales: 72000, orders: 165, products: 485 }
];

const categoryData = [
  { name: 'Électronique', value: 35, sales: 85000 },
  { name: 'Vêtements', value: 25, sales: 62000 },
  { name: 'Alimentaire', value: 20, sales: 48000 },
  { name: 'Maison', value: 12, sales: 29000 },
  { name: 'Autres', value: 8, sales: 19500 }
];

const topProducts = [
  { name: 'Laptop Pro 15"', sales: 245, revenue: 318255 },
  { name: 'Smartphone X', sales: 189, revenue: 151011 },
  { name: 'Tablet Air 10"', sales: 156, revenue: 85644 },
  { name: 'Monitor 27"', sales: 134, revenue: 53466 },
  { name: 'Headphones Pro', sales: 98, revenue: 29302 }
];

export default function ReportsPage() {
  const canExport = useCanExport('reports');

  const totalSales = salesData.reduce((acc, d) => acc + d.sales, 0);
  const totalOrders = salesData.reduce((acc, d) => acc + d.orders, 0);
  const avgOrderValue = Math.round(totalSales / totalOrders);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Rapports & Statistiques</h1>
          <p className="text-slate-500 mt-1">Analyse des performances</p>
        </div>

        {canExport && (
          <Button className="gap-2">
            <Download className="w-4 h-4" />
            Exporter
          </Button>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">CA Total</p>
              <p className="text-3xl font-bold text-slate-900">{totalSales.toLocaleString()} €</p>
              <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +12.5% vs N-1
              </p>
            </div>
            <DollarSign className="w-10 h-10 text-green-500" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Commandes</p>
              <p className="text-3xl font-bold text-slate-900">{totalOrders}</p>
              <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +8.3% vs N-1
              </p>
            </div>
            <FileText className="w-10 h-10 text-blue-500" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Panier Moyen</p>
              <p className="text-3xl font-bold text-slate-900">{avgOrderValue.toLocaleString()} €</p>
              <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +3.8% vs N-1
              </p>
            </div>
            <BarChart3 className="w-10 h-10 text-purple-500" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Produits Vendus</p>
              <p className="text-3xl font-bold text-slate-900">
                {salesData.reduce((acc, d) => acc + d.products, 0)}
              </p>
              <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +15.2% vs N-1
              </p>
            </div>
            <Package className="w-10 h-10 text-orange-500" />
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <CardHeader>
            <CardTitle>Évolution des Ventes</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2} name="Ventes (€)" />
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

      {/* Sales by Month Chart */}
      <Card className="p-6">
        <CardHeader>
          <CardTitle>Ventes et Commandes par Mois</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Bar yAxisId="left" dataKey="sales" fill="#3b82f6" name="Ventes (€)" />
              <Bar yAxisId="right" dataKey="orders" fill="#10b981" name="Commandes" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top Products Table */}
      <Card className="p-6">
        <CardHeader>
          <CardTitle>Top 5 Produits</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                    index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-slate-400' : index === 2 ? 'bg-orange-500' : 'bg-slate-300'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{product.name}</p>
                    <p className="text-sm text-slate-500">{product.sales} ventes</p>
                  </div>
                </div>
                <Badge variant="secondary" className="text-base px-3 py-1">
                  {product.revenue.toLocaleString()} €
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
