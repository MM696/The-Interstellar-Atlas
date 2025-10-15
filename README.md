# The Interstellar Atlas 🌍

A modern, interactive single-page application for exploring countries around the world. Built with React, TypeScript, Redux Toolkit, and the REST Countries API.

![The Interstellar Atlas](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue) ![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-2.9-purple) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.1-cyan)

## ✨ Features

### Core Features
- **📊 Main Dashboard**: Browse all countries with flag, name, population, and region information
- **🔍 Smart Search**: Real-time search by country name
- **🌎 Region Filter**: Filter countries by continent (Africa, Americas, Asia, Europe, Oceania)
- **📄 Client-Side Pagination**: Efficiently navigate through 250+ countries (12 per page)
- **🗺️ Detailed Country View**: Access comprehensive information including:
  - Native name, sub-region, capital
  - Top-level domain
  - Currencies with symbols
  - Languages spoken
  - Interactive map showing location
  - Border countries as clickable links
- **🔄 Smart Navigation**: Click on any border country to navigate to its details

### Bonus Features
- **🗺️ Interactive Maps**: Powered by Leaflet and OpenStreetMap
- **💾 Client-Side Caching**: 
  - Redux store caches fetched countries
  - localStorage persists data across sessions
  - Prevents unnecessary API calls
- **🔄 Data Persistence**: Refresh protection - state is restored from cache
- **⚡ Loading States**: Beautiful skeleton screens while data loads
- **❌ Error Handling**: User-friendly error messages with retry options
- **📱 Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **🎨 Modern UI**: Clean, gradient-based design with smooth animations

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm installed on your machine

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Atlas
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 🏗️ Architecture & Technical Decisions

### State Management: Redux Toolkit

**Why Redux Toolkit?**
- **Centralized State**: With country data being accessed across multiple components (Dashboard, Detail, Border Countries), a centralized store prevents prop drilling
- **Caching Layer**: Redux provides an excellent structure for implementing a caching mechanism
- **Async Thunks**: Built-in support for async operations with `createAsyncThunk` simplifies API calls
- **Developer Experience**: Redux DevTools integration for debugging
- **Scalability**: Easy to extend with additional slices if the app grows

**Structure:**
```
store/
├── store.ts          # Store configuration
├── countriesSlice.ts # Countries state, reducers, and thunks
└── hooks.ts          # Typed Redux hooks
```

**Features Implemented:**
- `allCountries`: Stores the complete list from API
- `countryCache`: Map of country codes to country details
- Loading states and error handling
- Filter states (search query, selected region)
- localStorage integration for persistence

### Routing: React Router DOM v6

**Why React Router?**
- Industry-standard routing solution
- Declarative routing with components
- Built-in hooks (`useParams`, `useNavigate`) for easy navigation
- Supports browser history API

**Routes:**
- `/` - Dashboard with all countries
- `/country/:code` - Country detail page (uses ISO 3166-1 alpha-3 code)

### Styling: Tailwind CSS

**Why Tailwind?**
- **Rapid Development**: Utility-first approach speeds up UI development
- **Consistency**: Design tokens ensure consistent spacing, colors, typography
- **Performance**: PurgeCSS removes unused styles in production
- **Responsive Design**: Mobile-first breakpoints make responsiveness easy
- **Customization**: Extended theme with custom colors and fonts

**Design Choices:**
- Gradient backgrounds for visual interest
- Card-based layouts for content organization
- Hover effects and transitions for interactivity
- Skeleton screens for perceived performance
- Custom color palette (blue/indigo gradient for primary actions)

### API Layer: Service Pattern

**Why a separate service layer?**
- **Separation of Concerns**: API logic separated from Redux logic
- **Reusability**: Functions can be used outside of Redux if needed
- **Testability**: Easy to mock and test API calls
- **Error Handling**: Centralized error handling and logging

**Implemented Endpoints:**
```typescript
fetchAllCountries()           // GET /v3.1/all
fetchCountryByCode(code)      // GET /v3.1/alpha/{code}
fetchCountriesByCodes(codes)  // Multiple parallel requests
searchCountriesByName(name)   // GET /v3.1/name/{name}
```

### Caching Strategy

**Multi-Layer Caching:**

1. **Redux Store Cache** (Session-level)
   - Countries fetched once are stored in `countryCache`
   - Checked before making API calls
   - Fast access for navigation between countries

2. **localStorage Cache** (Persistent)
   - `allCountries` saved to localStorage after first fetch
   - `countryCache` synced to localStorage on updates
   - Survives page refreshes and browser restarts
   - Automatically cleared if data becomes stale (can be extended)

**Benefits:**
- Reduced API calls (especially important for border countries)
- Faster navigation
- Offline-friendly (if data is cached)
- Better user experience

### Component Architecture

**Component Hierarchy:**
```
App
├── Header (Navigation)
└── Routes
    ├── Dashboard
    │   ├── SearchBar
    │   ├── RegionFilter
    │   ├── CountryCard (× 12)
    │   ├── Pagination
    │   └── LoadingGrid (skeleton)
    └── CountryDetail
        ├── CountryMap (Leaflet)
        ├── InfoItem (× 4)
        ├── DetailRow (× 2)
        └── LoadingDetail (skeleton)
```

**Design Patterns:**
- **Presentational Components**: Stateless components focused on UI (SearchBar, CountryCard)
- **Container Components**: Smart components with business logic (Dashboard, CountryDetail)
- **Custom Hooks**: `useAppDispatch`, `useAppSelector` for type-safe Redux access
- **Props Interface**: TypeScript interfaces for type safety

### TypeScript Integration

**Benefits:**
- Type safety for API responses
- IntelliSense and autocomplete
- Catch errors during development
- Self-documenting code through interfaces

**Key Types:**
```typescript
Country            // Complete country data structure
CountryCache       // Map of code → Country
Region             // Union type for valid regions
```

### Performance Optimizations

1. **Lazy Loading**: Images use `loading="lazy"` attribute
2. **Pagination**: Only 12 countries rendered at a time
3. **Memoization**: Filtered countries computed on-demand
4. **Efficient Rendering**: React keys on list items
5. **Code Splitting**: Potential for route-based splitting
6. **Caching**: Prevents redundant API calls

## 🎯 Trade-offs & Future Improvements

### Trade-offs Made

1. **localStorage Size Limit**
   - Storing all countries (~250KB) in localStorage
   - Trade-off: Works fine for this dataset, but could hit 5-10MB browser limits with larger datasets
   - Future: Implement IndexedDB for larger datasets

2. **No Offline Mode**
   - App requires internet for initial load and map tiles
   - Trade-off: Simpler implementation, REST Countries API requires connection
   - Future: Service Worker for offline support

3. **Basic Error States**
   - Generic error messages with retry button
   - Trade-off: Faster development, covers most cases
   - Future: Specific error messages (network error, 404, 500, etc.)

4. **No Virtual Scrolling**
   - Using pagination instead of infinite scroll or virtualization
   - Trade-off: Simpler UX, better for SEO
   - Future: Could implement react-window for very large lists

5. **No Search Debouncing**
   - Client-side filtering is instant, no API calls on search
   - Trade-off: Works well for pre-loaded data
   - Future: If switching to server-side search, add debouncing

### Future Enhancements

- **🔍 Advanced Filters**: Currency, language, population range
- **📊 Data Visualization**: Charts for population, area comparisons
- **🌓 Dark Mode**: Theme toggle for better accessibility
- **⭐ Favorites**: Save favorite countries to localStorage
- **🔄 Compare Mode**: Side-by-side country comparison
- **🌐 Internationalization**: Multi-language support
- **♿ Accessibility**: ARIA labels, keyboard navigation
- **🧪 Testing**: Unit tests (Jest), E2E tests (Cypress/Playwright)
- **📱 PWA**: Progressive Web App capabilities
- **🗺️ Better Maps**: Country boundaries visualization

## 📁 Project Structure

```
Atlas/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Header.tsx
│   │   ├── CountryCard.tsx
│   │   ├── CountryMap.tsx
│   │   ├── SearchBar.tsx
│   │   ├── RegionFilter.tsx
│   │   ├── Pagination.tsx
│   │   ├── LoadingGrid.tsx
│   │   ├── LoadingDetail.tsx
│   │   └── ErrorMessage.tsx
│   ├── pages/           # Page components
│   │   ├── Dashboard.tsx
│   │   └── CountryDetail.tsx
│   ├── store/           # Redux store
│   │   ├── store.ts
│   │   ├── countriesSlice.ts
│   │   └── hooks.ts
│   ├── services/        # API services
│   │   └── api.ts
│   ├── types/           # TypeScript types
│   │   └── country.ts
│   ├── App.tsx          # Root component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## 🛠️ Technologies Used

- **React 18** - UI library
- **TypeScript 5.9** - Type safety
- **Vite 7** - Build tool and dev server
- **Redux Toolkit 2.9** - State management
- **React Router DOM 7** - Client-side routing
- **Tailwind CSS 4** - Utility-first CSS framework
- **Leaflet & React-Leaflet** - Interactive maps
- **Lucide React** - Modern icon library
- **REST Countries API v3.1** - Country data source

## 📄 API Reference

This project uses the [REST Countries API](https://restcountries.com/):

- **Base URL**: `https://restcountries.com/v3.1`
- **No API key required**
- **Endpoints used**:
  - `GET /all` - Fetch all countries
  - `GET /alpha/{code}` - Fetch country by ISO code
  - `GET /name/{name}` - Search countries by name

## 🐛 Troubleshooting

**Countries not loading?**
- Check your internet connection
- REST Countries API might be down (rare)
- **400 Error**: If you encounter a 400 error, this indicates the REST Countries API is currently down or experiencing issues

**Map not showing?**
- Check browser console for errors
- Ensure Leaflet CSS is loaded (check index.html)

**Server won't start?**
- Make sure Node.js 16+ is installed: `node --version`
- Delete `node_modules` and run `npm install` again

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

Built with ❤️ as a technical assessment project to demonstrate:
- Modern React development patterns
- State management with Redux Toolkit
- TypeScript integration
- Responsive design
- API integration and caching strategies
- Clean code architecture

---

**Note**: This project was built as a showcase application. The commit history demonstrates incremental development with clear, descriptive commit messages.

