'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useRole } from '@/hooks/use-permissions';
import { Save, Building, MapPin, Phone, Mail, Bell, Shield, Database, Globe } from 'lucide-react';
import { toast } from 'sonner';

export default function SettingsPage() {
  const currentRole = useRole();

  const [generalSettings, setGeneralSettings] = useState({
    companyName: 'Gstock Enterprise',
    logo: '/logo.svg',
    email: 'contact@gstock.com',
    phone: '+33 1 23 45 67 89',
    address: '123 Rue du Commerce, 75001 Paris',
    currency: 'EUR',
    language: 'fr',
    timezone: 'Europe/Paris'
  });

  const [alertSettings, setAlertSettings] = useState({
    lowStockEnabled: true,
    lowStockThreshold: 10,
    emailAlerts: true,
    emailRecipients: 'admin@gstock.com, manager@gstock.com',
    alertFrequency: 'daily'
  });

  const [securitySettings, setSecuritySettings] = useState({
    passwordMinLength: 8,
    require2FA: false,
    sessionTimeout: 30,
    ipWhitelist: ''
  });

  const handleSaveGeneral = () => {
    toast.success('Paramètres généraux enregistrés avec succès');
  };

  const handleSaveAlerts = () => {
    toast.success('Paramètres d\'alertes enregistrés avec succès');
  };

  const handleSaveSecurity = () => {
    toast.success('Paramètres de sécurité enregistrés avec succès');
  };

  if (currentRole !== 'ADMIN') {
    return (
      <div className="flex items-center justify-center h-96">
        <Card className="p-8 text-center">
          <Shield className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-slate-900">Accès Non Autorisé</h2>
          <p className="text-slate-500 mt-2">Cette page est réservée aux administrateurs.</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Paramètres</h1>
        <p className="text-slate-500 mt-1">Configuration du système</p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList>
          <TabsTrigger value="general">Général</TabsTrigger>
          <TabsTrigger value="alerts">Alertes</TabsTrigger>
          <TabsTrigger value="security">Sécurité</TabsTrigger>
          <TabsTrigger value="warehouses">Entrepôts</TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="w-5 h-5" />
                Paramètres Généraux
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Nom de l'entreprise</Label>
                  <Input
                    id="companyName"
                    value={generalSettings.companyName}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, companyName: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email de contact</Label>
                  <Input
                    id="email"
                    type="email"
                    value={generalSettings.email}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, email: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input
                    id="phone"
                    value={generalSettings.phone}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, phone: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currency">Devise</Label>
                  <select
                    id="currency"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={generalSettings.currency}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, currency: e.target.value })}
                  >
                    <option value="EUR">EUR - Euro</option>
                    <option value="USD">USD - Dollar américain</option>
                    <option value="GBP">GBP - Livre sterling</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Adresse</Label>
                <Textarea
                  id="address"
                  value={generalSettings.address}
                  onChange={(e) => setGeneralSettings({ ...generalSettings, address: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="language">Langue</Label>
                  <select
                    id="language"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={generalSettings.language}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, language: e.target.value })}
                  >
                    <option value="fr">Français</option>
                    <option value="en">English</option>
                    <option value="es">Español</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timezone">Fuseau horaire</Label>
                  <select
                    id="timezone"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={generalSettings.timezone}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, timezone: e.target.value })}
                  >
                    <option value="Europe/Paris">Europe/Paris</option>
                    <option value="Europe/London">Europe/London</option>
                    <option value="America/New_York">America/New_York</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveGeneral} className="gap-2">
                  <Save className="w-4 h-4" />
                  Enregistrer
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Alerts Settings */}
        <TabsContent value="alerts">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Configuration des Alertes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Alertes de stock faible</Label>
                  <p className="text-sm text-slate-500">Recevoir des notifications quand le stock est bas</p>
                </div>
                <Switch
                  checked={alertSettings.lowStockEnabled}
                  onCheckedChange={(checked) => setAlertSettings({ ...alertSettings, lowStockEnabled: checked })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lowStockThreshold">Seuil d'alerte stock</Label>
                <Input
                  id="lowStockThreshold"
                  type="number"
                  value={alertSettings.lowStockThreshold}
                  onChange={(e) => setAlertSettings({ ...alertSettings, lowStockThreshold: parseInt(e.target.value) })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Alertes par email</Label>
                  <p className="text-sm text-slate-500">Envoyer les alertes par email</p>
                </div>
                <Switch
                  checked={alertSettings.emailAlerts}
                  onCheckedChange={(checked) => setAlertSettings({ ...alertSettings, emailAlerts: checked })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="emailRecipients">Destinataires des emails</Label>
                <Textarea
                  id="emailRecipients"
                  value={alertSettings.emailRecipients}
                  onChange={(e) => setAlertSettings({ ...alertSettings, emailRecipients: e.target.value })}
                  placeholder="email1@example.com, email2@example.com"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="alertFrequency">Fréquence des alertes</Label>
                <select
                  id="alertFrequency"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={alertSettings.alertFrequency}
                  onChange={(e) => setAlertSettings({ ...alertSettings, alertFrequency: e.target.value })}
                >
                  <option value="immediate">Immédiat</option>
                  <option value="hourly">Toutes les heures</option>
                  <option value="daily">Quotidien</option>
                  <option value="weekly">Hebdomadaire</option>
                </select>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveAlerts} className="gap-2">
                  <Save className="w-4 h-4" />
                  Enregistrer
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Paramètres de Sécurité
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="passwordMinLength">Longueur minimale du mot de passe</Label>
                <Input
                  id="passwordMinLength"
                  type="number"
                  value={securitySettings.passwordMinLength}
                  onChange={(e) => setSecuritySettings({ ...securitySettings, passwordMinLength: parseInt(e.target.value) })}
                  min={6}
                  max={32}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Double authentification (2FA)</Label>
                  <p className="text-sm text-slate-500">Obliger les utilisateurs à activer la 2FA</p>
                </div>
                <Switch
                  checked={securitySettings.require2FA}
                  onCheckedChange={(checked) => setSecuritySettings({ ...securitySettings, require2FA: checked })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sessionTimeout">Délai d'expiration de session (minutes)</Label>
                <Input
                  id="sessionTimeout"
                  type="number"
                  value={securitySettings.sessionTimeout}
                  onChange={(e) => setSecuritySettings({ ...securitySettings, sessionTimeout: parseInt(e.target.value) })}
                  min={5}
                  max={480}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ipWhitelist">Liste blanche IP (optionnel)</Label>
                <Textarea
                  id="ipWhitelist"
                  value={securitySettings.ipWhitelist}
                  onChange={(e) => setSecuritySettings({ ...securitySettings, ipWhitelist: e.target.value })}
                  placeholder="192.168.1.1, 10.0.0.0/24"
                  rows={3}
                />
                <p className="text-sm text-slate-500">Une adresse IP par ligne, séparez par des virgules pour des plages</p>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveSecurity} className="gap-2">
                  <Save className="w-4 h-4" />
                  Enregistrer
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Warehouses Settings */}
        <TabsContent value="warehouses">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                Gestion des Entrepôts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Entrepôt Principal</p>
                    <p className="text-sm text-slate-500">123 Rue du Commerce, 75001 Paris</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Modifier
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Entrepôt Secondaire</p>
                    <p className="text-sm text-slate-500">456 Avenue de Lyon, 69001 Lyon</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Modifier
                  </Button>
                </div>

                <Button className="w-full gap-2">
                  <Database className="w-4 h-4" />
                  Ajouter un Entrepôt
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
