import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Country, CountryCache, Region } from '../types/country';
import { fetchAllCountries, fetchCountryByCode } from '../services/api';

interface CountriesState {
  allCountries: Country[];
  countryCache: CountryCache;
  loading: boolean;
  error: string | null;
  selectedRegion: Region;
  searchQuery: string;
}

const initialState: CountriesState = {
  allCountries: [],
  countryCache: {},
  loading: false,
  error: null,
  selectedRegion: '',
  searchQuery: '',
};

// Load cache from localStorage on init
const loadCacheFromLocalStorage = (): CountryCache => {
  try {
    const cached = localStorage.getItem('countryCache');
    return cached ? JSON.parse(cached) : {};
  } catch {
    return {};
  }
};

// Save cache to localStorage
const saveCacheToLocalStorage = (cache: CountryCache) => {
  try {
    localStorage.setItem('countryCache', JSON.stringify(cache));
  } catch (error) {
    console.error('Failed to save cache to localStorage:', error);
  }
};

// Async thunks
export const loadAllCountries = createAsyncThunk(
  'countries/loadAll',
  async (_, { getState }) => {
    const state = getState() as { countries: CountriesState };
    
    // Check if we already have countries loaded
    if (state.countries.allCountries.length > 0) {
      return state.countries.allCountries;
    }
    
    // Try to load from localStorage first
    const cachedAllCountries = localStorage.getItem('allCountries');
    if (cachedAllCountries) {
      try {
        return JSON.parse(cachedAllCountries);
      } catch {
        // If parsing fails, fetch fresh data
      }
    }
    
    // Fetch from API
    const countries = await fetchAllCountries();
    
    // Save to localStorage for future use
    try {
      localStorage.setItem('allCountries', JSON.stringify(countries));
    } catch (error) {
      console.error('Failed to save countries to localStorage:', error);
    }
    
    return countries;
  }
);

export const loadCountryByCode = createAsyncThunk(
  'countries/loadByCode',
  async (code: string, { getState }) => {
    const state = getState() as { countries: CountriesState };
    
    // Check cache first
    if (state.countries.countryCache[code]) {
      return state.countries.countryCache[code];
    }
    
    // Fetch from API
    const country = await fetchCountryByCode(code);
    return country;
  }
);

const countriesSlice = createSlice({
  name: 'countries',
  initialState: {
    ...initialState,
    countryCache: loadCacheFromLocalStorage(),
  },
  reducers: {
    setSelectedRegion: (state, action: PayloadAction<Region>) => {
      state.selectedRegion = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    clearFilters: (state) => {
      state.selectedRegion = '';
      state.searchQuery = '';
    },
  },
  extraReducers: (builder) => {
    builder
      // Load all countries
      .addCase(loadAllCountries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadAllCountries.fulfilled, (state, action) => {
        state.loading = false;
        state.allCountries = action.payload;
      })
      .addCase(loadAllCountries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load countries';
      })
      // Load country by code
      .addCase(loadCountryByCode.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadCountryByCode.fulfilled, (state, action) => {
        state.loading = false;
        const country = action.payload;
        state.countryCache[country.cca3] = country;
        
        // Save updated cache to localStorage
        saveCacheToLocalStorage(state.countryCache);
      })
      .addCase(loadCountryByCode.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load country';
      });
  },
});

export const { setSelectedRegion, setSearchQuery, clearFilters } = countriesSlice.actions;
export default countriesSlice.reducer;

