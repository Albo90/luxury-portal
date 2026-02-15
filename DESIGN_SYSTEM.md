# 🎨 Design System - Luxury Portal

## Concept e Filosofia

### Vision
**"Refined Luxury"** - Un design che incarna l'eleganza discreta del lusso contemporaneo. Non urla, sussurra. Non intimorisce, invita.

### Principi Guida

1. **Eleganza senza eccessi**
   - Ogni elemento ha uno scopo
   - Niente decorazioni superflue
   - Rispetto per lo spazio bianco

2. **Accessibilità del lusso**
   - Design accogliente, non elitario
   - Navigazione intuitiva
   - Esperienza fluida per tutti

3. **Qualità percepita**
   - Attenzione ai dettagli
   - Transizioni curate
   - Typography raffinata

4. **Fluidità e naturalezza**
   - Animazioni sottili
   - Movimenti organici
   - Feedback immediato

---

## 🎨 Palette Colori

### Colori Primari

```css
--primary-dark: #1a1a1a     /* Nero elegante */
--primary-black: #0d0d0d    /* Nero profondo */
--bg-white: #ffffff         /* Bianco puro */
--bg-cream: #faf9f7        /* Crema caldo */
```

### Colori Accent

```css
--accent-gold: #c9a961        /* Oro champagne */
--accent-champagne: #e4d5b7   /* Beige dorato */
```

### Colori Testo

```css
--text-primary: #2c2c2c      /* Testo principale */
--text-secondary: #6b6b6b    /* Testo secondario */
--text-light: #9a9a9a        /* Testo disabilitato */
```

### Colori UI

```css
--bg-light-grey: #f5f5f5
--border-light: #e8e8e8
--border-gold: rgba(201, 169, 97, 0.3)
```

### Utilizzo

- **Oro**: Solo per accenti, CTA principali, hover states
- **Nero**: Testo principale, elementi premium
- **Crema**: Sfondi secondari, card alternative
- **Grigio**: Testo secondario, bordure

---

## ✍️ Typography

### Font Families

**Display Font: Cormorant Garamond**
- Serif elegante e sofisticato
- Usato per: titoli, prezzi, elementi distintivi
- Pesi: 300 (Light), 400 (Regular), 500 (Medium), 600 (SemiBold)

**Body Font: Montserrat**
- Sans-serif moderno e leggibile
- Usato per: testo corpo, UI, navigazione
- Pesi: 300 (Light), 400 (Regular), 500 (Medium), 600 (SemiBold)

### Scala Tipografica

```
Hero Title:     clamp(42px, 6vw, 72px)  - Cormorant
Page Title:     clamp(36px, 5vw, 56px)  - Cormorant
Section Title:  clamp(36px, 4vw, 48px)  - Cormorant
Card Title:     20px                     - Cormorant
Body Large:     16px                     - Montserrat
Body Regular:   15px                     - Montserrat
Body Small:     14px                     - Montserrat
Caption:        13px                     - Montserrat
Tiny:           11-12px                  - Montserrat
```

### Letterspacing

```
Titoli display:  1-3px
Titoli sezione:  0.5-1px
Uppercase UI:    1.5-2px
Body text:       0.3-0.5px
```

---

## 🎭 Animazioni e Transizioni

### Timing Functions

```css
--transition-smooth: all 0.4s cubic-bezier(0.4, 0, 0.2, 1)
--transition-fast: all 0.2s cubic-bezier(0.4, 0, 0.2, 1)
```

### Filosofia Animazioni

**✅ Cosa animare:**
- Hover states (transform, color)
- Page transitions
- Component reveals
- Loading states
- Interactive feedback

**❌ Cosa NON animare:**
- Scroll normale
- Layout shifts
- Background changes (troppo aggressive)

### Principali Animazioni

**fadeInUp**
```css
0%: opacity 0, translateY(30px)
100%: opacity 1, translateY(0)
Duration: 0.6s ease-out
```

**slideInLeft/Right**
```css
0%: opacity 0, translateX(±30px)
100%: opacity 1, translateX(0)
Duration: 0.6s ease-out
```

**Stagger Animations**
- Product cards: delay incrementale 0.1s
- List items: delay 0.05s tra elementi

---

## 📐 Spacing System

### Base Scale (basato su 4px)

```
4px   (xs)
8px   (sm)
12px  (md)
16px  (lg)
20px  (xl)
24px  (2xl)
32px  (3xl)
40px  (4xl)
48px  (5xl)
60px  (6xl)
80px  (7xl)
100px (8xl)
120px (9xl)
```

### Utilizzo

**Gap/Padding interni:**
- Card padding: 24-28px
- Section padding: 60-100px
- Container padding: 20-40px

**Margin tra sezioni:**
- Sezioni homepage: 100-120px
- Blocchi contenuto: 40-60px
- Elementi correlati: 16-24px

---

## 🖼️ Layout

### Breakpoints

```css
Mobile Small:   320px
Mobile:         480px
Tablet:         768px
Desktop:        1024px
Desktop Large:  1200px
Desktop XL:     1400px
```

### Container

```css
max-width: 1400px
padding: 0 40px (desktop)
padding: 0 30px (tablet)
padding: 0 20px (mobile)
```

### Grid Systems

**Product Grid:**
```
Desktop:  4 colonne (320px min)
Tablet:   3 colonne (280px min)
Mobile:   2 colonne (160px min)
```

**Layout Principali:**
```
Products Page: 280px sidebar + 1fr content
Cart Page: 1fr items + 420px summary
Product Detail: 1fr gallery + 1fr info
```

---

## 🎯 Componenti Chiave

### Navbar

**Struttura:**
- Top: Logo, Search, Actions
- Bottom: Menu navigazione

**Caratteristiche:**
- Sticky con backdrop blur
- Trasparenza 95%
- Border bottom sottile
- Dropdown con animation slide-down

### Product Card

**Interazioni:**
1. Hover: translateY(-8px)
2. Image: scale(1.05) su hover
3. Buttons reveal: opacity 0→1, translateX
4. Wishlist: sempre visibile mobile

**Elementi:**
- Badge featured (oro)
- Wishlist button (top-right)
- Rating stars (oro)
- Add to cart (reveal su hover)

### Hero Section

**Design:**
- Gradient background dark
- Glow radial animations
- Typography gerarchica
- CTA outline con backdrop blur

### Footer

**Struttura:**
- 5 colonne (1 principale + 4 secondarie)
- Social icons
- Newsletter inline
- Bottom bar con legal + payments

---

## 🎨 Stati Interattivi

### Hover States

**Buttons:**
```css
transform: translateY(-2px)
box-shadow: elevated
background: gold variant
```

**Links:**
```css
color: gold
::after line expand (width: 0 → 100%)
```

**Cards:**
```css
transform: translateY(-8px)
img scale: 1.05
```

### Focus States

```css
outline: 2px solid gold
outline-offset: 2px
box-shadow: 0 0 0 3px rgba(gold, 0.1)
```

### Loading States

- Skeleton loaders (gradient animation)
- Spinner rings (3 anelli rotanti)
- Pulse animation per testi

---

## ♿ Accessibilità

### WCAG Compliance

- **Contrasto testi**: Minimo AA (4.5:1)
- **Focus visibile**: Sempre presente
- **Keyboard navigation**: Completa
- **Screen reader**: ARIA labels

### Features

```css
/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  animation-duration: 0.01ms !important;
}

/* Screen reader only */
.sr-only { 
  position: absolute;
  clip: rect(0,0,0,0);
}
```

---

## 📱 Responsive Behavior

### Mobile First Approach

**Priorità Mobile:**
1. Touch targets: min 44px
2. Buttons full-width quando necessario
3. Filtri: drawer invece che sidebar
4. Navigation: hamburger menu
5. Images: lazy loading

**Tablet:**
- Navbar condensata
- Grid 2-3 colonne
- Sidebar ridotta

**Desktop:**
- Full experience
- Hover effects
- Sidebar fissa (sticky)

---

## 🎪 Best Practices

### Performance

- CSS-only animations quando possibile
- Transform e opacity per animazioni (GPU)
- Lazy loading immagini
- Font preload
- Critical CSS inline

### UX

- Feedback immediato su azioni
- Loading states chiari
- Error messages visibili
- Success confirmations
- Empty states informativi

### Manutenzione

- CSS variables per colori
- Componenti modulari
- Naming convention BEM-like
- Comments nei file CSS
- Utility classes

---

## 🔮 Future Enhancements

### Planned

1. **Dark Mode**
   - Palette invertita
   - Gold più luminoso
   - Transizione smooth

2. **Micro-interactions**
   - Product quick view
   - Image zoom on hover
   - Cart item remove animation

3. **Advanced Animations**
   - Page transitions
   - Scroll-triggered reveals
   - Parallax effects (subtle)

4. **Components**
   - Toast notifications branded
   - Modal windows
   - Mega menu categories
   - Product comparison

---

## 📚 Resources

### Fonts
- Google Fonts: Cormorant Garamond
- Google Fonts: Montserrat

### Icons
- React Icons (FaIcons)

### Inspirations
- High-end fashion e-commerce
- Luxury brand websites
- Editorial design
- Swiss typography

---

**Ultimo aggiornamento**: Febbraio 2026  
**Designer**: Sistema di design creato per Luxury Portal
