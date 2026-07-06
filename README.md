# L'Oasi del Benessere di Camilla Depaoli

Sito web del centro estetico **L'Oasi del Benessere** di Camilla Depaoli — Oleggio (NO).

Sito **statico** (HTML/CSS/JS puri, nessuna dipendenza da compilare), pronto per
la pubblicazione su **Cloudflare Pages**.

---

## 📁 Struttura

```
.
├── index.html          # Pagina unica (Home, Chi Siamo, Servizi, Galleria, Contatti)
├── css/style.css       # Stili
├── js/main.js          # Menu mobile, animazioni, caricamento automatico foto
├── images/             # Logo e foto (vedi images/README.md)
│   ├── logo.svg        # Logo segnaposto (sostituibile con logo.png reale)
│   └── README.md       # Istruzioni per caricare logo e foto
├── _headers            # Header di sicurezza/cache per Cloudflare Pages
└── README.md
```

## 🖼️ Aggiungere logo e foto

Carica i file nella cartella `images/` con i nomi indicati in
[`images/README.md`](images/README.md). Appariranno automaticamente:
i segnaposto verdi verranno sostituiti dalle immagini reali.

## ✏️ Personalizzare i contenuti

Apri `index.html` e aggiorna dove serve:
- **Numero di telefono**: cerca `tel:+390000000000` e il testo
  *"Aggiungi il numero di telefono"* (sezione Contatti).
- **Email**: `info@loasidelbenessere.it` (sezione Contatti e footer).
- **Indirizzo / orari**: sezione Contatti (`id="contatti"`).
- **Instagram**: link a `instagram.com/loasi__delbenessere` — verificare che sia corretto.

## 🚀 Pubblicazione su Cloudflare Pages

### Opzione A — collegando il repository GitHub (consigliata)
1. Vai su **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
2. **Connect to Git** e seleziona questo repository.
3. Build settings:
   - **Framework preset**: `None`
   - **Build command**: *(lasciare vuoto)*
   - **Build output directory**: `/`  (la root del repo)
4. **Save and Deploy**. Ad ogni push sul branch `main` il sito si aggiorna da solo.

### Opzione B — deploy diretto con Wrangler (senza build)
```bash
npm install -g wrangler
wrangler pages deploy . --project-name=oasi-del-benessere
```

### Dominio personalizzato
In Cloudflare Pages → **Custom domains**, aggiungi il dominio della cliente
(es. `www.loasidelbenessere.it`) e segui le istruzioni DNS.

## 🔍 Anteprima locale
Trattandosi di un sito statico basta aprire `index.html` nel browser,
oppure servire la cartella:
```bash
python3 -m http.server 8000
# poi apri http://localhost:8000
```
