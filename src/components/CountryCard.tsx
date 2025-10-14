import { Link } from 'react-router-dom';
import { Users, MapPin } from 'lucide-react';
import { Country } from '../types/country';

interface CountryCardProps {
  country: Country;
}

const CountryCard = ({ country }: CountryCardProps) => {
  const formatPopulation = (population: number) => {
    return new Intl.NumberFormat('en-US').format(population);
  };

  return (
    <Link
      to={`/country/${country.cca3}`}
      className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
    >
      {/* Flag */}
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img
          src={country.flags.svg || country.flags.png}
          alt={country.flags.alt || `Flag of ${country.name.common}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
          {country.name.common}
        </h3>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-gray-600">
            <Users className="w-4 h-4 flex-shrink-0" />
            <span className="text-sm">
              <span className="font-medium">{formatPopulation(country.population)}</span> people
            </span>
          </div>

          <div className="flex items-center gap-2 text-gray-600">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span className="text-sm">{country.region}</span>
          </div>
        </div>

        {country.capital && country.capital[0] && (
          <div className="pt-2 border-t border-gray-100">
            <p className="text-sm text-gray-500">
              Capital: <span className="font-medium text-gray-700">{country.capital[0]}</span>
            </p>
          </div>
        )}
      </div>
    </Link>
  );
};

export default CountryCard;

