# IT
# 🍖 Pimp Your Grill - Web Application

Aceasta este o aplicație web completă, care permite pasionaților de grătare să posteze, să vizualizeze și să aprecieze ("să dea mici") grătarele altor utilizatori, într-un mediu interactiv și securizat.

---

## 🚀 Cum se rulează aplicația?

Pentru a rula proiectul local, este nevoie de două terminale deschise (unul pentru Backend și unul pentru Frontend). Pentru backend se ruleaza prima data comanda sudo systemctl start mongod si apoi npm run dev, iar pentru frontend se ruleaza direct comanda npm run dev.

---

## ✅ Task-uri Completate

### Frontend
- [x] **Design Fidel:** Implementarea paginilor (Homepage, Login, Register) exact conform design-ului primit (HTML/CSS).
- [x] **Routing:** Navigare completă folosind `react-router-dom`.
- [x] **Autentificare:** Formulare funcționale de Login și Register cu validare și mesaje de eroare/succes.
- [x] **Header & Footer:** Navbar-ul este stateful, este prezent pe toate paginile aplicației și conține logo-ul site-ului și link-urile de navigație.
- [x] **Pagina de Profil:** Vizualizarea datelor utilizatorului și a postărilor proprii.
- [x] **Grills Page:** Listare grătare, Search Bar funcțional, împărțire pe categorii (All vs Best).
- [x] **Interactivitate:** Pop-up (Modal) pentru detalii, butoane de Edit/Delete condiționate de rol.
- [x] **Responsive:** Aplicația este optimizată pentru mobil și desktop.

### Backend
- [x] **API REST:** Server Node.js/Express funcțional pe portul 4000.
- [x] **Bază de date:** Conectare la MongoDB și modele Mongoose (`User`, `Grill`).
- [x] **Securitate:** Hash-uirea parolelor cu `bcryptjs` și protejarea rutelor cu `JWT` (JSON Web Tokens).
- [x] **CRUD Complet:** Rute pentru Create, Read, Update, Delete grătare.
- [x] **Upload Imagini:** Suport pentru încărcarea imaginilor în format Base64.

---

## 🌟 Bonusuri Implementate

1.  **Sistem de "Mici" (Buget Limitat):**
    - Fiecare utilizator primește un buget de 50 de mici la înregistrare.
    - Când dă Like, pierde un mic. Când dă Unlike, îl primește înapoi.
    - Dacă bugetul e 0, nu mai poate vota.

2.  **Roluri de Utilizator (Admin):**
    - Utilizatorii cu rol de **Admin** pot șterge orice postare din aplicație.

3.  **Google Sign-In:**
    - Autentificare rapidă folosind contul de Google, integrată complet cu backend-ul (creare automată de cont dacă nu există).

4. **Roluri de Utilizator (Obișnuit):**
    - Utilizatorii obișnuiți pot șterge/edita propriile postări.

5. **Încărcare fotografie:**
    - Utilizatorul are posibilitatea de a apăsa butonul de “Upload photo” pentru a selecta o imagine din storage-ul propriu sau pentru a face drag&drop cu imaginea.

6. **Forgot password:**
    - Funcționalitate pentru resetarea parolei utilizatorilor. 

---

## 💻 Abordarea în Cod

### Structura
- **Frontend:** React + Vite. Am folosit `Context API` (`AuthContext`) pentru a gestiona starea globală a utilizatorului (logat/delogat, token, buget mici) și a evita "prop drilling".
- **Backend:** Express MVC-ish. Rutele sunt separate (`auth.js`, `grills.js`), logica de validare a token-ului este izolată într-un middleware (`middleware/auth.js`), iar structura datelor este definită în modele (`models/`).

### Securitate
- **Protected Routes:** Am creat o componentă `ProtectedRoute` care blochează accesul la pagini private (`/profile`, `/add-grill`) dacă utilizatorul nu este autentificat, redirecționându-l la Login.
- **JWT:** Token-ul este stocat în `localStorage` și trimis în header-ul `x-auth-token` la fiecare cerere care necesită autorizare. Backend-ul verifică semnătura token-ului înainte de a permite accesul.

### Stilizare
Am folosit CSS pur (`index.css`) cu variabile CSS pentru culori (`--theme-red`, etc.) pentru a menține consistența design-ului și a face codul ușor de întreținut. Design-ul este responsive folosind Media Queries.

---

## 📚 Ce am învățat

Fiind primul meu proiect de acest tip, am trecut de la teorie la practică și am înțeles cum funcționează fiecare element al aplicatiei:

* **Cum se leagă totul:** Am înțeles în sfârșit cum vorbește Frontend-ul (React) cu Backend-ul (Node.js) și cum datele circulă între ele.
* **Datele au nevoie de o casă:** Am învățat să folosesc MongoDB pentru ca userii și postările să nu dispară când dau refresh la pagină.
* **Login-ul e complex:** Am descoperit că autentificarea nu e doar un formular, ci implică securitate, parole criptate și token-uri (JWT).
* **React State:** Am învățat să fac site-ul interactiv (să apară butoane, să se schimbe imagini) folosind `useState`.
* **Debugging:** Cea mai importantă lecție – am învățat să nu mă panichez când văd erori roșii în consolă, ci să le citesc și să le rezolv.