import type { Country } from '../types/country';

const BASE_URL = 'https://restcountries.com/v3.1';

/**
 * Fetches all countries from the REST Countries API
 */
export const fetchAllCountries = async (): Promise<Country[]> => {
  try {
    const response = await fetch(`${BASE_URL}/all?fields=name,cca3,capital,region,subregion,population,flags,languages,currencies,tld,borders,latlng`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching all countries:', error);
    throw error;
  }
};

/**
 * Fetches a single country by its code
 */
export const fetchCountryByCode = async (code: string): Promise<Country> => {
  try {
    const response = await fetch(`${BASE_URL}/alpha/${code}?fields=name,cca3,capital,region,subregion,population,flags,languages,currencies,tld,borders,latlng`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching country with code ${code}:`, error);
    throw error;
  }
};

/**
 * Fetches multiple countries by their codes
 */
export const fetchCountriesByCodes = async (codes: string[]): Promise<Country[]> => {
  try {
    const promises = codes.map(code => fetchCountryByCode(code));
    return await Promise.all(promises);
  } catch (error) {
    console.error('Error fetching countries by codes:', error);
    throw error;
  }
};

/**
 * Searches for countries by name
 */
export const searchCountriesByName = async (name: string): Promise<Country[]> => {
  try {
    const response = await fetch(`${BASE_URL}/name/${name}?fields=name,cca3,capital,region,subregion,population,flags,languages,currencies,tld,borders,latlng`);
    
    if (!response.ok) {
      if (response.status === 404) {
        return [];
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error searching for country ${name}:`, error);
    throw error;
  }
};

