import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, MapPin, Globe, DollarSign, Languages } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loadCountryByCode } from '../store/countriesSlice';
import { fetchCountriesByCodes } from '../services/api';
import CountryMap from '../components/CountryMap';
import LoadingDetail from '../components/LoadingDetail';
import ErrorMessage from '../components/ErrorMessage';
import { Country } from '../types/country';

const CountryDetail = () => {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { countryCache, allCountries, loading, error } = useAppSelector(
    (state) => state.countries
  );
  const [borderCountries, setBorderCountries] = useState<Country[]>([]);
  const [loadingBorders, setLoadingBorders] = useState(false);

  const country = code ? countryCache[code] || allCountries.find(c => c.cca3 === code) : null;

  useEffect(() => {
    if (code && !country) {
      dispatch(loadCountryByCode(code));
    }
  }, [code, country, dispatch]);

  useEffect(() => {
    const loadBorderCountries = async () => {
      if (country?.borders && country.borders.length > 0) {
        setLoadingBorders(true);
        try {
          // Check cache first
          const cachedBorders = country.borders
            .map(borderCode => countryCache[borderCode])
            .filter(Boolean);

          if (cachedBorders.length === country.borders.length) {
            setBorderCountries(cachedBorders as Country[]);
          } else {
            // Fetch missing borders
            const borders = await fetchCountriesByCodes(country.borders);
            setBorderCountries(borders);
          }
        } catch (err) {
          console.error('Failed to load border countries:', err);
        } finally {
          setLoadingBorders(false);
        }
      } else {
        setBorderCountries([]);
      }
    };

    if (country) {
      loadBorderCountries();
    }
  }, [country, countryCache]);

  if (loading && !country) {
    return <LoadingDetail />;
  }

  if (error || !country) {
    return <ErrorMessage message={error || 'Country not found'} />;
  }

  const formatPopulation = (population: number) => {
    return new Intl.NumberFormat('en-US').format(population);
  };

  const getNativeName = () => {
    if (!country.name.nativeName) return country.name.common;
    const nativeNames = Object.values(country.name.nativeName);
    return nativeNames[0]?.common || country.name.common;
  };

  const getCurrencies = () => {
    if (!country.currencies) return 'N/A';
    return Object.values(country.currencies)
      .map(curr => `${curr.name} (${curr.symbol})`)
      .join(', ');
  };

  const getLanguages = () => {
    if (!country.languages) return 'N/A';
    return Object.values(country.languages).join(', ');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span className="font-medium">Back</span>
      </button>

      {/* Country Header */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 p-8">
          {/* Flag */}
          <div className="relative">
            <img
              src={country.flags.svg || country.flags.png}
              alt={country.flags.alt || `Flag of ${country.name.common}`}
              className="w-full h-auto rounded-lg shadow-md"
            />
          </div>

          {/* Basic Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {country.name.common}
              </h1>
              <p className="text-xl text-gray-600">{country.name.official}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoItem
                icon={<Users className="w-5 h-5" />}
                label="Population"
                value={formatPopulation(country.population)}
              />
              <InfoItem
                icon={<MapPin className="w-5 h-5" />}
                label="Region"
                value={country.region}
              />
              <InfoItem
                icon={<Globe className="w-5 h-5" />}
                label="Sub Region"
                value={country.subregion || 'N/A'}
              />
              <InfoItem
                icon={<MapPin className="w-5 h-5" />}
                label="Capital"
                value={country.capital?.[0] || 'N/A'}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Information */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="bg-white rounded-xl shadow-lg p-6 space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Details</h2>
          
          <DetailRow label="Native Name" value={getNativeName()} />
          <DetailRow label="Top Level Domain" value={country.tld?.join(', ') || 'N/A'} />
          
          <div className="pt-2">
            <div className="flex items-start gap-3">
              <DollarSign className="w-5 h-5 text-gray-400 mt-1" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500">Currencies</p>
                <p className="text-gray-900">{getCurrencies()}</p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <div className="flex items-start gap-3">
              <Languages className="w-5 h-5 text-gray-400 mt-1" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500">Languages</p>
                <p className="text-gray-900">{getLanguages()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Map */}
        {country.latlng && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Location</h2>
            <CountryMap
              center={[country.latlng[0], country.latlng[1]]}
              countryName={country.name.common}
            />
          </div>
        )}
      </div>

      {/* Border Countries */}
      {(country.borders && country.borders.length > 0) && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Border Countries</h2>
          
          {loadingBorders ? (
            <div className="flex gap-3 flex-wrap">
              {[...Array(country.borders.length)].map((_, i) => (
                <div
                  key={i}
                  className="h-10 w-32 bg-gray-200 rounded-lg animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="flex gap-3 flex-wrap">
              {borderCountries.map((borderCountry) => (
                <Link
                  key={borderCountry.cca3}
                  to={`/country/${borderCountry.cca3}`}
                  className="px-6 py-2 bg-gray-100 hover:bg-blue-500 hover:text-white rounded-lg transition-colors font-medium text-gray-700"
                >
                  {borderCountry.name.common}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

interface InfoItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const InfoItem = ({ icon, label, value }: InfoItemProps) => (
  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
    <div className="text-gray-400">{icon}</div>
    <div>
      <p className="text-xs font-medium text-gray-500">{label}</p>
      <p className="text-sm font-semibold text-gray-900">{value}</p>
    </div>
  </div>
);

interface DetailRowProps {
  label: string;
  value: string;
}

const DetailRow = ({ label, value }: DetailRowProps) => (
  <div className="flex justify-between items-center py-2 border-b border-gray-100">
    <span className="text-sm font-medium text-gray-500">{label}</span>
    <span className="text-sm text-gray-900 font-medium">{value}</span>
  </div>
);

export default CountryDetail;

