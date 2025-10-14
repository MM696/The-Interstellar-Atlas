import { Country } from '../types/country';

const BASE_URL = 'https://restcountries.com/v3.1';

/**
 * Fetches all countries from the REST Countries API
 */
export const fetchAllCountries = async (): Promise<Country[]> => {
  try {
    console.log('🌍 Fetching all countries from API...');
    const url = `${BASE_URL}/all`;
    console.log('📡 Request URL:', url);
    
    const response = await fetch(url);
    console.log('📥 Response status:', response.status, response.statusText);
    
    if (!response.ok) {
      console.error('❌ API returned error status:', response.status);
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('✅ Successfully fetched', data.length, 'countries');
    console.log('📊 Sample country data:', data[0]);
    return data;
  } catch (error) {
    console.error('❌ Error fetching all countries:', error);
    throw error;
  }
};

/**
 * Fetches a single country by its code
 */
export const fetchCountryByCode = async (code: string): Promise<Country> => {
  try {
    console.log(`🔍 Fetching country by code: ${code}`);
    const url = `${BASE_URL}/alpha/${code}`;
    console.log('📡 Request URL:', url);
    
    const response = await fetch(url);
    console.log('📥 Response status:', response.status, response.statusText);
    
    if (!response.ok) {
      console.error(`❌ Failed to fetch country ${code}:`, response.status);
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log(`✅ Successfully fetched country: ${data.name?.common || code}`);
    return data;
  } catch (error) {
    console.error(`❌ Error fetching country with code ${code}:`, error);
    throw error;
  }
};

/**
 * Fetches multiple countries by their codes
 */
export const fetchCountriesByCodes = async (codes: string[]): Promise<Country[]> => {
  try {
    console.log(`🔍 Fetching ${codes.length} border countries:`, codes);
    const promises = codes.map(code => fetchCountryByCode(code));
    const results = await Promise.all(promises);
    console.log(`✅ Successfully fetched ${results.length} border countries`);
    return results;
  } catch (error) {
    console.error('❌ Error fetching countries by codes:', error);
    throw error;
  }
};

/**
 * Searches for countries by name
 */
export const searchCountriesByName = async (name: string): Promise<Country[]> => {
  try {
    console.log(`🔍 Searching for countries by name: "${name}"`);
    const url = `${BASE_URL}/name/${name}`;
    console.log('📡 Request URL:', url);
    
    const response = await fetch(url);
    console.log('📥 Response status:', response.status, response.statusText);
    
    if (!response.ok) {
      if (response.status === 404) {
        console.log(`ℹ️ No countries found matching "${name}"`);
        return [];
      }
      console.error(`❌ Failed to search for "${name}":`, response.status);
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log(`✅ Found ${data.length} countries matching "${name}"`);
    return data;
  } catch (error) {
    console.error(`❌ Error searching for country ${name}:`, error);
    throw error;
  }
};

