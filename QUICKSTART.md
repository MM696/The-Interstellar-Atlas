# Quick Start Guide - The Interstellar Atlas

## 🚀 Get Up and Running in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open in Browser
Navigate to: **http://localhost:5173**

---

## 📋 What You'll See

### Dashboard (Home Page)
- **250+ Countries**: Displayed in a beautiful card layout
- **Search Bar**: Type to search countries by name (e.g., "Germany", "Japan")
- **Region Filter**: Dropdown to filter by continent
- **Pagination**: Navigate through 12 countries per page

### Country Detail Page
Click any country card to see:
- **Flag & Basic Info**: Name, population, region, capital
- **Detailed Information**: Native name, currencies, languages, domain
- **Interactive Map**: Shows the country's location
- **Border Countries**: Clickable links to neighboring countries

---

## ✨ Key Features to Test

### 1. **Search**
- Type "United" → See United States, United Kingdom, etc.
- Search works with filters!

### 2. **Filter by Region**
- Select "Asia" → Only Asian countries
- Combine with search for precise results

### 3. **Navigate Border Countries**
- Go to Germany's detail page
- Click on "France" in Border Countries
- Navigate seamlessly between neighbors

### 4. **Caching & Performance**
- Visit a country (e.g., Brazil)
- Click on a border country (Argentina)
- Go back to Brazil → Instant load (cached!)
- Refresh page → Data persists (localStorage)

### 5. **Responsive Design**
- Resize your browser window
- Try on mobile (responsive breakpoints)
- All features work on any screen size

---

## 🛠️ Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

### Preview Production Build
```bash
npm run preview
```

---

## 🎯 Testing Checklist

- [ ] Dashboard loads with all countries
- [ ] Search functionality works
- [ ] Region filter works
- [ ] Pagination works (12 items per page)
- [ ] Country detail page displays all information
- [ ] Map shows correct location
- [ ] Border countries are clickable and navigate correctly
- [ ] Data persists on page refresh
- [ ] Responsive design works on mobile
- [ ] Loading states appear during data fetch
- [ ] Error handling works (try navigating to /country/INVALID)

---

## 📦 Tech Stack

- **React 18** + **TypeScript**
- **Redux Toolkit** (State Management)
- **React Router** (Navigation)
- **Tailwind CSS** (Styling)
- **Leaflet** (Maps)
- **REST Countries API** (Data)

---

## 🐛 Troubleshooting

**Server won't start?**
- Make sure Node.js 16+ is installed: `node --version`
- Delete `node_modules` and run `npm install` again

**Countries not loading?**
- Check your internet connection
- REST Countries API might be down (rare)
- **400 Error**: If you encounter a 400 error, this indicates the REST Countries API is currently down or experiencing issues

**Map not showing?**
- Check browser console for errors
- Ensure Leaflet CSS is loaded (check index.html)

---

## 🎨 Customization Ideas

Want to extend the project? Try:
- Add dark mode toggle
- Implement favorites (save to localStorage)
- Add more filters (population range, language)
- Create a comparison view (compare 2 countries side-by-side)
- Add weather data integration

---

**Enjoy exploring the world! 🌍**

