import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loadAllCountries, setSelectedRegion, setSearchQuery } from '../store/countriesSlice';
import CountryCard from '../components/CountryCard';
import SearchBar from '../components/SearchBar';
import RegionFilter from '../components/RegionFilter';
import Pagination from '../components/Pagination';
import LoadingGrid from '../components/LoadingGrid';
import ErrorMessage from '../components/ErrorMessage';
import type { Country } from '../types/country';

const ITEMS_PER_PAGE = 12;

const Dashboard = () => {
  const dispatch = useAppDispatch();
  const { allCountries, loading, error, selectedRegion, searchQuery } = useAppSelector(
    (state) => state.countries
  );
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(loadAllCountries());
  }, [dispatch]);

  // Filter countries based on search and region
  const filteredCountries = allCountries.filter((country: Country) => {
    const matchesSearch = country.name.common
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion === '' || country.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  // Pagination
  const totalPages = Math.ceil(filteredCountries.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentCountries = filteredCountries.slice(startIndex, endIndex);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedRegion]);

  const handleSearchChange = (value: string) => {
    dispatch(setSearchQuery(value));
  };

  const handleRegionChange = (region: string) => {
    dispatch(setSelectedRegion(region as any));
  };

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
          Discover the World
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Explore detailed information about countries, their cultures, and neighboring nations
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-6 rounded-xl shadow-sm">
        <SearchBar value={searchQuery} onChange={handleSearchChange} />
        <RegionFilter value={selectedRegion} onChange={handleRegionChange} />
      </div>

      {/* Results Info */}
      {!loading && (
        <div className="flex items-center justify-between">
          <p className="text-gray-600">
            Showing <span className="font-semibold">{currentCountries.length}</span> of{' '}
            <span className="font-semibold">{filteredCountries.length}</span> countries
          </p>
        </div>
      )}

      {/* Countries Grid */}
      {loading ? (
        <LoadingGrid />
      ) : (
        <>
          {currentCountries.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-gray-500">No countries found</p>
              <p className="text-gray-400 mt-2">Try adjusting your search or filter</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {currentCountries.map((country: Country) => (
                <CountryCard key={country.cca3} country={country} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </>
      )}
    </div>
  );
};

export default Dashboard;

