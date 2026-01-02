'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import { Loader2, Package } from 'lucide-react';

interface StockMovementModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  products: any[];
  onSave: (movement: any) => void;
}

export function StockMovementModal({ open, onOpenChange, products, onSave }: StockMovementModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    productId: '',
    quantity: '',
    type: 'IN',
    reference: '',
    notes: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.productId || !formData.quantity) {
      toast.error('Veuillez sélectionner un produit et entrer une quantité');
      return;
    }

    const quantity = parseInt(formData.quantity);
    if (quantity <= 0) {
      toast.error('La quantité doit être supérieure à 0');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    const product = products.find(p => p.id === formData.productId);
    const movementData = {
      productId: formData.productId,
      productName: product?.name || '',
      quantity: formData.type === 'OUT' ? -quantity : quantity,
      type: formData.type === 'IN' ? 'Entrée' : 'Sortie',
      reference: formData.reference || (formData.type === 'IN' ? 'LIV-' : 'ADJ-') + Date.now().toString().slice(-4),
      notes: formData.notes
    };

    onSave(movementData);
    setIsLoading(false);
    onOpenChange(false);

    // Reset form
    setFormData({
      productId: '',
      quantity: '',
      type: 'IN',
      reference: '',
      notes: ''
    });

    toast.success(`Mouvement de stock enregistré : ${formData.type === 'IN' ? '+' : '-'}${quantity} ${product?.name}`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            <div className="flex items-center gap-2">
              <Package className="w-5 h-5" />
              Mouvement de Stock
            </div>
          </DialogTitle>
          <DialogDescription>
            Enregistrez une entrée ou une sortie de stock
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="productId">Produit *</Label>
            <Select
              value={formData.productId}
              onValueChange={(value) => setFormData({ ...formData, productId: value })}
              required
            >
              <SelectTrigger id="productId">
                <SelectValue placeholder="Sélectionner un produit" />
              </SelectTrigger>
              <SelectContent>
                {products.map((product) => (
                  <SelectItem key={product.id} value={product.id.toString()}>
                    {product.ref} - {product.name} (Stock: {product.stock})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Type *</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => setFormData({ ...formData, type: value })}
                required
              >
                <SelectTrigger id="type">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="IN">Entrée (+)</SelectItem>
                  <SelectItem value="OUT">Sortie (-)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Quantité *</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                placeholder="0"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="reference">Référence (optionnel)</Label>
            <Input
              id="reference"
              placeholder="Ex: LIV-001, CMD-002"
              value={formData.reference}
              onChange={(e) => setFormData({ ...formData, reference: e.target.value.toUpperCase() })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Input
              id="notes"
              placeholder="Motif du mouvement..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              Annuler
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Enregistrement...
                </>
              ) : (
                'Enregistrer le mouvement'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
