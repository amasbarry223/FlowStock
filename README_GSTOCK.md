# Gstock - Gestion de Stock Intelligente

Application de gestion de stock complète avec contrôle d'accès basé sur les rôles (RBAC).

## 🎯 Fonctionnalités Principales

### Système d'Authentification
- ✅ Page de connexion avec validation en temps réel
- ✅ 4 rôles d'utilisateur : ADMIN, MANAGER, SELLER, VIEWER
- ✅ Session persistante avec localStorage
- ✅ Badge de rôle visible dans l'interface

### Contrôle d'Accès Basé sur les Rôles (RBAC)
- ✅ Permissions granulaires par module et action
- ✅ Sidebar dynamique (onglets visibles selon le rôle)
- ✅ Protection des routes (redirection automatique)
- ✅ Actions conditionnelles (CRUD selon les permissions)

### Pages de l'Application

#### Dashboard
- **ADMIN** : Vue complète avec KPIs avancés, graphiques, et statistiques système
- **MANAGER** : Vue gestion avec KPIs opérationnels et graphiques détaillés
- **SELLER** : Vue simplifiée avec KPIs ventes et commandes
- **VIEWER** : Vue lecture seule

#### Produits
- Liste complète avec recherche et filtres
- KPIs : total, en stock, stock faible, valeur totale
- Actions conditionnelles : créer/modifier/supprimer selon permissions

#### Stock
- Suivi des mouvements de stock (entrées/sorties)
- Filtres par type et recherche
- KPIs : variation totale, entrées, sorties

#### Commandes
- Gestion des commandes clients
- Filtres par statut
- Création de commandes selon le rôle

#### Fournisseurs
- Gestion des fournisseurs avec notes
- Coordonnées complètes
- Visible pour : ADMIN, MANAGER

#### Clients
- Gestion des clients avec historique d'achat
- Statistiques par client
- Visible pour : ADMIN, MANAGER, SELLER

#### Rapports
- Analyses et statistiques détaillées
- Graphiques interactifs (Line, Bar, Pie)
- Export des données
- Visible pour : ADMIN, MANAGER

#### Utilisateurs (ADMIN ONLY)
- Gestion complète des utilisateurs
- Création/modification/suppression
- Changement de rôle
- Réinitialisation mot de passe

#### Paramètres (ADMIN ONLY)
- Configuration générale (entreprise, devise, langue)
- Configuration des alertes (stock faible, notifications)
- Paramètres de sécurité (mot de passe, 2FA, session)
- Gestion des entrepôts

#### Logs & Audit (ADMIN ONLY)
- Journal d'audit complet
- Filtrage par utilisateur, action, date
- Export des logs

## 👥 Rôles et Permissions

### ADMIN (Administrateur)
- Accès complet à tous les onglets
- Gestion des utilisateurs et paramètres système
- Permissions : view, create, edit, delete, manage, export sur tous les modules

### MANAGER (Gestionnaire)
- Dashboard complet, Produits, Stock, Commandes
- Fournisseurs, Clients, Rapports
- Permissions : CRUD produits (sans delete), manage stock
- **NON** : Utilisateurs, Paramètres, Logs

### SELLER (Vendeur)
- Dashboard simplifié, Produits (lecture), Stock (consultation)
- Commandes (création), Clients (lecture/création)
- Permissions : view sur la plupart, create sur commandes et clients
- **NON** : Fournisseurs, Rapports, Utilisateurs, Paramètres, Logs

### VIEWER (Lecture seule)
- Dashboard, Produits (lecture), Stock (lecture), Commandes (lecture)
- **NON** : Fournisseurs, Clients, Rapports, Utilisateurs, Paramètres, Logs

## 🔑 Comptes de Test

```
Admin:      admin@gstock.com / admin123
Manager:    manager@gstock.com / manager123
Seller:     seller@gstock.com / seller123
Viewer:     viewer@gstock.com / viewer123
```

## 🛠️ Technologies Utilisées

- **Framework** : Next.js 15 avec App Router
- **Langage** : TypeScript 5
- **Styling** : Tailwind CSS 4 + shadcn/ui
- **State Management** : Zustand (authentification)
- **Database** : Prisma ORM (SQLite)
- **Charts** : Recharts
- **Icons** : Lucide React
- **Notifications** : Sonner

## 📁 Structure du Projet

```
src/
├── app/
│   ├── (dashboard)/        # Groupe de routes protégées
│   │   ├── dashboard/      # Page d'accueil (adaptative)
│   │   ├── products/       # Gestion produits
│   │   ├── stock/          # Gestion stock
│   │   ├── orders/         # Gestion commandes
│   │   ├── suppliers/      # Gestion fournisseurs
│   │   ├── clients/        # Gestion clients
│   │   ├── reports/        # Rapports
│   │   ├── users/          # Gestion utilisateurs (Admin)
│   │   ├── settings/       # Paramètres (Admin)
│   │   ├── logs/           # Logs audit (Admin)
│   │   └── layout.tsx      # Layout principal
│   ├── login/              # Page de connexion
│   ├── page.tsx            # Page d'accueil (redirection)
│   └── layout.tsx          # Root layout
├── components/
│   ├── sidebar.tsx         # Sidebar avec menu dynamique
│   ├── navbar.tsx          # Navbar avec user menu
│   └── ui/                 # Composants shadcn/ui
├── hooks/
│   ├── use-permissions.ts  # Hooks de permissions
│   └── use-toast.ts        # Toast notifications
├── lib/
│   ├── auth-store.ts       # Zustand store (auth)
│   ├── permissions.ts      # Système de permissions
│   ├── db.ts               # Prisma client
│   └── utils.ts            # Utilitaires
└── types/
    └── auth.ts             # Types TypeScript

prisma/
└── schema.prisma           # Schéma de base de données
```

## 🚀 Installation & Démarrage

```bash
# Installation des dépendances
bun install

# Push du schéma de base de données
bun run db:push

# Lancer le serveur de développement
bun run dev

# Vérifier le code
bun run lint
```

## 💡 Architecture

### Système d'Authentification
- Zustand store pour la gestion d'état
- Persistence avec localStorage
- Mock users pour le développement
- Route protection avec useEffect

### Système de Permissions
- `rolePermissions` : Définition des permissions par rôle
- `usePermission()` : Hook pour vérifier les permissions
- Actions conditionnelles : `canCreate`, `canEdit`, `canDelete`, etc.

### Layout Protégé
- DashboardLayout : Vérifie l'authentification
- Redirection automatique vers /login si non connecté
- Sidebar et Navbar partagées

## 🎨 Design

- **Palette de couleurs** : Sans indigo/bleu (sauf spécification)
- **Responsive Design** : Mobile-first avec breakpoints
- **Composants** : shadcn/ui (New York style)
- **Feedback** : Toast notifications, loading states
- **Transitions** : Framer Motion pour les interactions

## 📊 Base de Données

Le schéma Prisma inclut :
- Users (avec rôles)
- Products (avec stock et catégories)
- StockMovements (historique)
- Orders (avec statuts)
- Suppliers, Clients
- Settings (configuration)
- AuditLog (journal d'audit)

## 🔒 Sécurité

- Validation des formulaires
- Protection des routes
- Permissions granulaires
- Session timeout configurable
- (2FA configurable - à implémenter en production)

## 📝 Notes

- Pour la production, remplacer les mock users par une vraie API
- Le hashage des mots de passe doit être implémenté côté backend
- Les logs doivent être stockés en base de données
- La gestion des fichiers images peut être ajoutée avec un service de stockage

## 🎯 Prochaines Améliorations

- [ ] API backend complète avec Next.js API routes
- [ ] Intégration avec z-ai-web-dev-sdk pour les fonctionnalités AI
- [ ] Export PDF/Excel des rapports
- [ ] Notifications en temps réel avec WebSocket
- [ ] Gestion des avatars utilisateurs
- [ ] Recherche avancée avec filtres multiples
- [ ] Mode hors ligne avec PWA
- [ ] Tests unitaires et E2E
