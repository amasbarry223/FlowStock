'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useCanCreate, useCanEdit, useCanDelete } from '@/hooks/use-permissions';
import { Plus, Search, MoreVertical, Edit, Trash2, Eye } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ProductModal } from '@/components/modals/product-modal';
import { DeleteConfirmDialog } from '@/components/modals/delete-confirm-dialog';
import { toast } from 'sonner';

const initialProducts = [
  { id: 1, ref: 'LP-001', name: 'Laptop Pro 15"', category: 'Électronique', price: 1299, stock: 25, status: 'En stock' },
  { id: 2, ref: 'SM-023', name: 'Smartphone X', category: 'Électronique', price: 799, stock: 50, status: 'En stock' },
  { id: 3, ref: 'TB-045', name: 'Tablet Air 10"', category: 'Électronique', price: 549, stock: 5, status: 'Stock faible' },
  { id: 4, ref: 'HD-078', name: 'Headphones Pro', category: 'Audio', price: 299, stock: 30, status: 'En stock' },
  { id: 5, ref: 'CH-102', name: 'Charger USB-C', category: 'Accessoires', price: 49, stock: 100, status: 'En stock' },
  { id: 6, ref: 'KB-156', name: 'Keyboard Mechanical', category: 'Accessoires', price: 149, stock: 20, status: 'En stock' },
  { id: 7, ref: 'MS-189', name: 'Mouse Wireless', category: 'Accessoires', price: 79, stock: 45, status: 'En stock' },
  { id: 8, ref: 'MN-201', name: 'Monitor 27"', category: 'Électronique', price: 399, stock: 15, status: 'En stock' },
];

export default function ProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [isDeleting, setIsDeleting] = useState(false);

  const canCreate = useCanCreate('products');
  const canEdit = useCanEdit('products');
  const canDelete = useCanDelete('products');

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.ref.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateProduct = () => {
    setSelectedProduct(null);
    setModalMode('create');
    setIsProductModalOpen(true);
  };

  const handleEditProduct = (product: any) => {
    setSelectedProduct(product);
    setModalMode('edit');
    setIsProductModalOpen(true);
  };

  const handleDeleteProduct = (product: any) => {
    setSelectedProduct(product);
    setIsDeleteDialogOpen(true);
  };

  const handleSaveProduct = (productData: any) => {
    if (modalMode === 'create') {
      const newProduct = {
        ...productData,
        id: products.length + 1
      };
      setProducts([...products, newProduct]);
    } else {
      setProducts(products.map(p =>
        p.id === selectedProduct.id
          ? { ...p, ...productData }
          : p
      ));
    }
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setProducts(products.filter(p => p.id !== selectedProduct.id));
    setIsDeleting(false);
    toast.success(`Produit "${selectedProduct.name}" supprimé avec succès`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestion des Produits</h1>
          <p className="text-slate-500 mt-1">{products.length} produits au total</p>
        </div>

        {canCreate && (
          <Button onClick={handleCreateProduct} className="gap-2">
            <Plus className="w-4 h-4" />
            Nouveau Produit
          </Button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Produits</p>
              <p className="text-2xl font-bold text-slate-900">{products.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">En Stock</p>
              <p className="text-2xl font-bold text-green-600">
                {products.filter(p => p.status === 'En stock').length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Stock Faible</p>
              <p className="text-2xl font-bold text-orange-600">
                {products.filter(p => p.status === 'Stock faible').length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Valeur Totale</p>
              <p className="text-2xl font-bold text-slate-900">
                {products.reduce((acc, p) => acc + p.price * p.stock, 0).toLocaleString()} €
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle>Liste des Produits</CardTitle>
            <div className="relative">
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
                  <TableHead>Référence</TableHead>
                  <TableHead>Nom</TableHead>
                  <TableHead>Catégorie</TableHead>
                  <TableHead className="text-right">Prix</TableHead>
                  <TableHead className="text-right">Stock</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="w-[70px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">{product.ref}</TableCell>
                    <TableCell>{product.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{product.category}</Badge>
                    </TableCell>
                    <TableCell className="text-right font-semibold">
                      {product.price.toLocaleString()} €
                    </TableCell>
                    <TableCell className="text-right">{product.stock}</TableCell>
                    <TableCell>
                      <Badge
                        variant={product.status === 'En stock' ? 'default' : 'destructive'}
                      >
                        {product.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => toast.info(`Détails : ${product.name}`)}>
                            <Eye className="w-4 h-4 mr-2" />
                            Voir détails
                          </DropdownMenuItem>
                          {canEdit && (
                            <DropdownMenuItem onClick={() => handleEditProduct(product)}>
                              <Edit className="w-4 h-4 mr-2" />
                              Modifier
                            </DropdownMenuItem>
                          )}
                          {canDelete && (
                            <DropdownMenuItem
                              onClick={() => handleDeleteProduct(product)}
                              className="text-destructive focus:text-destructive"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Supprimer
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Modals */}
      <ProductModal
        open={isProductModalOpen}
        onOpenChange={setIsProductModalOpen}
        product={selectedProduct}
        onSave={handleSaveProduct}
        mode={modalMode}
      />

      <DeleteConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={handleConfirmDelete}
        title="Supprimer le Produit"
        description="Êtes-vous sûr de vouloir supprimer ce produit ? Cette action est irréversible."
        itemName={selectedProduct?.name}
        isLoading={isDeleting}
      />
    </div>
  );
}
