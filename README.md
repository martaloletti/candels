# Rituali — sito statico

Landing page in HTML, CSS e JavaScript puro, costruita sulla presentazione **“Rituali Aromaterapici – Collezione Candele”**. Non richiede framework, build, database o servizi esterni: è pronta per essere pubblicata con GitHub Pages.

## Anteprima locale

Apri `index.html` nel browser. Per una verifica più fedele al comportamento di hosting, puoi anche avviare un piccolo server locale dalla cartella del progetto:

```bash
python -m http.server 8000
```

Poi visita `http://localhost:8000`.

## Pubblicazione su GitHub Pages

1. Crea un nuovo repository GitHub (ad esempio `rituali-candele`).
2. Carica **tutti** i file e le cartelle di questo progetto nella root del repository: `index.html`, `css/`, `js/` e `assets/`.
3. Apri **Settings → Pages** nel repository.
4. In **Build and deployment**, seleziona **Deploy from a branch**.
5. Scegli il branch `main` e la cartella `/ (root)`, quindi salva.
6. Dopo la pubblicazione, GitHub mostrerà l'indirizzo del sito nella stessa pagina Pages.

## Personalizzazioni prima della pubblicazione

Modifica `js/config.js`:

```js
window.SITE_CONFIG = {
  brandName: "Il tuo marchio",
  contactEmail: "ciao@iltuodominio.it",
  instagramUrl: "https://www.instagram.com/iltuoprofilo/"
};
```

- `brandName`: aggiorna il nome mostrato nell'intestazione e nel footer.
- `contactEmail`: se valorizzato con un indirizzo valido, attiva il pulsante email e la sezione contatti. Se resta vuoto, questi collegamenti non vengono mostrati.
- `instagramUrl`: se valorizzato con un URL `https://`, mostra il collegamento Instagram nel footer.

Puoi inoltre aggiornare title, descrizione SEO e testi direttamente in `index.html`.

## Cosa contiene

- Pagina responsive per desktop, tablet e smartphone.
- Sezioni per UNWIND, GLOW e GROUND, con palette, note olfattive e momento suggerito.
- Sezione “Trova il tuo momento” e tre rituali descritti in quattro gesti.
- Immagini fotografiche estratte dalle pagine 3, 6 e 9 della presentazione fornita (attualmente illustrative: sostituiscile con foto definitive dei prodotti prima della vendita).
- Menu mobile, animazioni leggere e rispetto dell'impostazione `prefers-reduced-motion`.

## Nota sui contenuti

La presentazione non specifica prezzi, formato, peso, durata di combustione, materiali, disponibilità o procedure d'acquisto. Per questo la pagina è una **vetrina di collezione** e non simula un checkout né inventa caratteristiche commerciali. Prima di vendere online, completa le informazioni di prodotto e le indicazioni di sicurezza/etichettatura applicabili.

Le descrizioni sono formulate come esperienza sensoriale e rituale personale; non vengono presentate come promesse di trattamento medico o di effetti clinici sul sistema nervoso.
