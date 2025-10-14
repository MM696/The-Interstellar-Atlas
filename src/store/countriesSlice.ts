import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Country, CountryCache, Region } from '../types/country';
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
    console.log('📦 [Redux] loadAllCountries thunk called');
    const state = getState() as { countries: CountriesState };
    
    // Check if we already have countries loaded
    if (state.countries.allCountries.length > 0) {
      console.log('✅ [Redux] Countries already loaded in state:', state.countries.allCountries.length);
      return state.countries.allCountries;
    }
    
    // Try to load from localStorage first
    console.log('💾 [Redux] Checking localStorage for cached countries...');
    const cachedAllCountries = localStorage.getItem('allCountries');
    if (cachedAllCountries) {
      try {
        const parsed = JSON.parse(cachedAllCountries);
        console.log('✅ [Redux] Found cached countries in localStorage:', parsed.length);
        return parsed;
      } catch (error) {
        console.warn('⚠️ [Redux] Failed to parse cached countries, fetching fresh data', error);
      }
    } else {
      console.log('ℹ️ [Redux] No cached countries found in localStorage');
    }
    
    // Fetch from API
    console.log('🌐 [Redux] Fetching countries from API...');
    const countries = await fetchAllCountries();
    
    // Save to localStorage for future use
    try {
      localStorage.setItem('allCountries', JSON.stringify(countries));
      console.log('💾 [Redux] Saved countries to localStorage');
    } catch (error) {
      console.error('❌ [Redux] Failed to save countries to localStorage:', error);
    }
    
    return countries;
  }
);

export const loadCountryByCode = createAsyncThunk(
  'countries/loadByCode',
  async (code: string, { getState }) => {
    console.log(`📦 [Redux] loadCountryByCode thunk called for: ${code}`);
    const state = getState() as { countries: CountriesState };
    
    // Check cache first
    if (state.countries.countryCache[code]) {
      console.log(`✅ [Redux] Country ${code} found in cache`);
      return state.countries.countryCache[code];
    }
    
    // Fetch from API
    console.log(`🌐 [Redux] Fetching country ${code} from API...`);
    const country = await fetchCountryByCode(code);
    console.log(`✅ [Redux] Successfully loaded country: ${country.name?.common || code}`);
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

