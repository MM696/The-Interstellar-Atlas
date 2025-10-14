import { Link } from 'react-router-dom';
import { Globe } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity w-fit">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-lg">
            <Globe className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              The Interstellar Atlas
            </h1>
            <p className="text-sm text-gray-500">Explore countries around the world</p>
          </div>
        </Link>
      </div>
    </header>
  );
};

export default Header;

