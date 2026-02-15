# Portale del Lusso

Un portale e-commerce per prodotti di lusso costruito con Django (backend) e React (frontend), con un design elegante e raffinato.

## 🎨 Design Caratteristiche

### Design Concept: "Refined Luxury"
Il design segue una filosofia di **lusso accessibile** - elegante e sofisticato ma mai intimidatorio o pacchiano.

### Palette Colori
- **Neutri Eleganti**: Nero (#1a1a1a), Grigio scuro, Bianco, Crema
- **Accenti Preziosi**: Oro champagne (#c9a961), Beige dorato
- **Contrasti Sottili**: Ombre delicate, transizioni fluide

### Typography
- **Display Font**: Cormorant Garamond (serif) - per titoli ed elementi distintivi
- **Body Font**: Montserrat (sans-serif) - per testo e UI
- **Caratteristiche**: Spaziatura generosa, pesi variabili, letterspacing raffinato

### Animazioni e Interazioni
- **Filosofia**: Sottili, fluide, mai eccessive
- **Transizioni**: Cubic-bezier personalizzate per movimento naturale
- **Hover States**: Transform leggere, cambio colore graduale
- **Loading**: Spinner eleganti con anelli multipli
- **Scroll**: Reveal progressivi con stagger delay

### Layout e Spacing
- **White Space**: Generoso utilizzo di spazio negativo
- **Grid System**: Responsive con breakpoint pensati
- **Padding/Margin**: Sistema coerente (20px, 40px, 60px, 100px)
- **Container**: Max-width 1400px per ampio respiro

### Elementi Distintivi
- ✨ **Navbar sticky** con blur backdrop
- ✨ **Product cards** con hover fluidi e reveal progressivi
- ✨ **Hero section** con gradient animato
- ✨ **Footer** dark con sezioni organizzate
- ✨ **Filtri laterali** con animazioni personalizzate
- ✨ **Gallery prodotto** con thumbnails interattive
- ✨ **Carrello** con animazioni per ogni item

## Caratteristiche Funzionali

### Backend (Django)
- API REST con Django REST Framework
- Gestione prodotti, categorie e brand
- Sistema di autenticazione utenti
- Carrello e gestione ordini
- Sistema di recensioni
- Wishlist per utenti registrati
- Admin panel completo

### Frontend (React)
- Interfaccia moderna e responsive
- Navigazione con React Router
- Gestione stato con Context API
- Carrello dinamico
- Sistema di autenticazione
- Ricerca e filtri prodotti

## Struttura del Progetto

```
luxury-portal/
├── backend/          # Django Backend
│   ├── luxury_portal/    # Configurazione principale
│   ├── products/         # App prodotti
│   ├── users/            # App utenti
│   └── orders/           # App ordini e carrello
└── frontend/         # React Frontend
    ├── public/
    └── src/
        ├── components/   # Componenti React (Navbar, Footer, Loading, ProductCard)
        ├── pages/        # Pagine (Home, Products, ProductDetail, Cart)
        ├── context/      # Context providers (Auth, Cart)
        ├── services/     # API services
        └── *.css         # CSS modulari per ogni componente/pagina
```

## Installazione e Avvio

### Backend

1. Naviga nella cartella backend:
```bash
cd backend
```

2. Crea un ambiente virtuale Python:
```bash
python -m venv venv
source venv/bin/activate  # Linux/Mac
# oppure
venv\Scripts\activate  # Windows
```

3. Installa le dipendenze:
```bash
pip install -r requirements.txt
```

4. Esegui le migrazioni:
```bash
python manage.py makemigrations
python manage.py migrate
```

5. Crea un superuser per l'admin:
```bash
python manage.py createsuperuser
```

6. Popola il database con dati di esempio:
```bash
python manage.py populate_db

# Per resettare e ripopolare da zero:
python manage.py populate_db --clear
```

7. Avvia il server di sviluppo:
```bash
python manage.py runserver
```

Il backend sarà disponibile su `http://localhost:8000`
Admin panel: `http://localhost:8000/admin`

### Frontend

1. Naviga nella cartella frontend:
```bash
cd frontend
```

2. Installa le dipendenze:
```bash
npm install
```

3. Avvia l'applicazione React:
```bash
npm start
```

Il frontend sarà disponibile su `http://localhost:3000`

## 🎯 Design Responsivo

Il design si adatta perfettamente a tutti i dispositivi:

- **Desktop (>1200px)**: Layout completo con sidebar, grid 4 colonne
- **Tablet (768px-1200px)**: Grid 2-3 colonne, navbar condensata
- **Mobile (<768px)**: Layout verticale, menu mobile, touch-friendly

### Breakpoints
```css
1200px: Desktop large
1024px: Desktop standard  
768px: Tablet
480px: Mobile large
320px: Mobile small
```

## 📦 File CSS Struttura

- `App.css`: Stili base, navbar, product cards, utilities globali
- `Home.css`: Hero section, categories grid, newsletter
- `Products.css`: Filtri laterali, layout prodotti
- `ProductDetail.css`: Gallery, info prodotto, recensioni
- `Cart.css`: Layout carrello, summary
- `Footer.css`: Footer completo con social e links
- `Loading.css`: Componente loading animato
- `utilities.css`: Helper classes, animations, accessibility

## API Endpoints Principali

### Prodotti
- `GET /api/products/` - Lista prodotti
- `GET /api/products/{slug}/` - Dettaglio prodotto
- `GET /api/products/featured/` - Prodotti in evidenza
- `GET /api/products/new_arrivals/` - Nuovi arrivi
- `GET /api/products/categories/` - Lista categorie
- `GET /api/products/brands/` - Lista brand

### Utenti
- `POST /api/users/register/` - Registrazione
- `POST /api/users/login/` - Login
- `POST /api/users/logout/` - Logout
- `GET /api/users/current/` - Utente corrente
- `GET /api/users/wishlist/` - Wishlist

### Ordini
- `GET /api/orders/cart/current/` - Carrello corrente
- `POST /api/orders/cart/add_item/` - Aggiungi al carrello
- `POST /api/orders/cart/update_item/` - Aggiorna quantità
- `POST /api/orders/cart/remove_item/` - Rimuovi dal carrello
- `GET /api/orders/orders/` - Lista ordini
- `POST /api/orders/orders/` - Crea ordine

## 🚀 Prossimi Miglioramenti

1. **Pagine Login/Registrazione** con design raffinato
2. **Checkout Flow** multi-step elegante
3. **Pagina Profilo** utente con dashboard
4. **Sistema Wishlist** completo
5. **Ricerca Avanzata** con filtri dinamici
6. **Integrazione Pagamenti** (Stripe/PayPal)
7. **Sistema Review** con upload foto
8. **Email Templates** branded
9. **Performance Optimization** (lazy loading, code splitting)
10. **SEO** e meta tags

## 📱 Accessibilità

- ✅ Focus states visibili
- ✅ Keyboard navigation
- ✅ ARIA labels
- ✅ Screen reader support
- ✅ Reduced motion support
- ✅ Color contrast WCAG AA

## 🎭 Filosofia Design

> "Il vero lusso non urla, sussurra. Il design deve invitare, non intimidire."

Questo portale incarna l'eleganza discreta del lusso contemporaneo:
- Spazio bianco generoso
- Transizioni fluide e naturali
- Typography raffinata ma leggibile
- Colori sofisticati mai pacchiani
- Interazioni piacevoli mai eccessive

## Note Tecniche

- Database: SQLite per sviluppo (PostgreSQL consigliato per produzione)
- Immagini: Caricate via admin panel
- CORS: Configurato per frontend React
- Responsive: Mobile-first approach
- Fonts: Google Fonts (Cormorant Garamond, Montserrat)

## Licenza

Questo è un progetto dimostrativo.
