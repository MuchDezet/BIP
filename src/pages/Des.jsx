import { useState } from 'react';
import { Map, Globe, ArrowUpRight, Filter, Search, SlidersHorizontal, Download, Share2 } from 'lucide-react';

export default function Des() {
  const [viewMode, setViewMode] = useState('grid');
  const [activeFilter, setActiveFilter] = useState('all');
  
  const destinations = [
    {
      id: 1,
      name: "Singapore",
      category: "Asia",
      exportVolume: "$1.2B",
      growth: "+8.7%",
      products: ["Electronics", "Pharmaceuticals", "Machinery"],
      flagColor: "bg-red-600"
    },
    {
      id: 2,
      name: "United States",
      category: "North America",
      exportVolume: "$3.6B",
      growth: "+4.2%",
      products: ["Agricultural Products", "Technology", "Services"],
      flagColor: "bg-blue-700"
    },
    {
      id: 3,
      name: "Germany",
      category: "Europe",
      exportVolume: "$2.4B",
      growth: "+3.5%",
      products: ["Automotive", "Machinery", "Chemical Products"],
      flagColor: "bg-red-600"
    },
    {
      id: 4,
      name: "Australia",
      category: "Oceania",
      exportVolume: "$1.8B",
      growth: "+5.1%",
      products: ["Minerals", "Agricultural Products", "Services"],
      flagColor: "bg-blue-700"
    },
    {
      id: 5,
      name: "South Africa",
      category: "Africa",
      exportVolume: "$0.9B",
      growth: "+2.8%",
      products: ["Minerals", "Agricultural Products", "Manufacturing"],
      flagColor: "bg-red-600"
    },
    {
      id: 6,
      name: "Brazil",
      category: "South America",
      exportVolume: "$1.5B",
      growth: "+6.3%",
      products: ["Agricultural Products", "Mining", "Manufacturing"],
      flagColor: "bg-blue-700"
    }
  ];
  
  const filterOptions = [
    { id: 'all', label: 'All Regions' },
    { id: 'Asia', label: 'Asia' },
    { id: 'Europe', label: 'Europe' },
    { id: 'North America', label: 'North America' },
    { id: 'South America', label: 'South America' },
    { id: 'Africa', label: 'Africa' },
    { id: 'Oceania', label: 'Oceania' }
  ];
  
  const filteredDestinations = activeFilter === 'all' 
    ? destinations 
    : destinations.filter(dest => dest.category === activeFilter);
  
  return (
    <div className="bg-gray-50 min-h-screen pt-25 p-6"> {/* Perubahan hanya di sini */}
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Export Destinations</h1>
            <p className="text-gray-600 mt-1">Manage and explore your international export markets</p>
          </div>
          <div className="flex gap-3">
            <button className="bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-800 transition-colors">
              <Download size={16} />
              Export Data
            </button>
            <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors">
              <Share2 size={16} />
              Share
            </button>
          </div>
        </div>
        
        {/* Control Panel */}
        <div className="bg-white p-4 rounded-xl shadow-sm mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search destinations..." 
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button 
                onClick={() => setViewMode('grid')} 
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'text-gray-500'}`}
              >
                <SlidersHorizontal size={18} />
              </button>
              <button 
                onClick={() => setViewMode('map')} 
                className={`p-2 rounded-lg ${viewMode === 'map' ? 'bg-white shadow-sm' : 'text-gray-500'}`}
              >
                <Map size={18} />
              </button>
              <button 
                onClick={() => setViewMode('globe')} 
                className={`p-2 rounded-lg ${viewMode === 'globe' ? 'bg-white shadow-sm' : 'text-gray-500'}`}
              >
                <Globe size={18} />
              </button>
            </div>
            
            <div className="relative inline-block">
              <select 
                className="bg-white border border-gray-300 text-gray-700 px-4 py-2 pr-8 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-600"
                value={activeFilter}
                onChange={(e) => setActiveFilter(e.target.value)}
              >
                {filterOptions.map(option => (
                  <option key={option.id} value={option.id}>{option.label}</option>
                ))}
              </select>
              <Filter className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>
          </div>
        </div>
        
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-medium opacity-90">Total Export Volume</h3>
            <p className="text-3xl font-bold mt-2">$11.4B</p>
            <p className="mt-1 text-red-100">+5.3% from last year</p>
          </div>
          
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-medium opacity-90">Export Destinations</h3>
            <p className="text-3xl font-bold mt-2">48 Countries</p>
            <p className="mt-1 text-blue-100">+3 new markets this quarter</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-blue-700">
            <h3 className="text-lg font-medium text-gray-700">Top Performing Region</h3>
            <p className="text-3xl font-bold mt-2 text-gray-900">Asia</p>
            <p className="mt-1 text-gray-500">37% of total export volume</p>
          </div>
        </div>
        
        {/* Destination Grid */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDestinations.map(destination => (
              <div key={destination.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-shadow">
                <div className="h-2 w-full flex">
                  <div className={`${destination.flagColor} flex-1`}></div>
                  <div className="bg-white flex-1"></div>
                  <div className="bg-blue-700 flex-1"></div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{destination.name}</h3>
                      <p className="text-sm text-gray-500">{destination.category}</p>
                    </div>
                    <div className="bg-gray-100 px-3 py-1 rounded-full">
                      <span className="text-gray-800 font-medium">{destination.growth}</span>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700">Export Volume</span>
                      <span className="font-bold text-gray-900">{destination.exportVolume}</span>
                    </div>
                    <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: `${parseInt(destination.exportVolume.replace(/[^0-9.]/g, '')) / 3.6 * 100}%` }}></div>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <span className="text-sm text-gray-600">Top Export Products:</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {destination.products.map((product, idx) => (
                        <span key={idx} className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full">
                          {product}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center">
                    <button className="text-blue-700 text-sm font-medium hover:underline flex items-center gap-1">
                      View Market Details <ArrowUpRight size={14} />
                    </button>
                    <div className="flex gap-2">
                      <button className="p-2 rounded-full hover:bg-gray-100">
                        <Download size={16} className="text-gray-500" />
                      </button>
                      <button className="p-2 rounded-full hover:bg-gray-100">
                        <Share2 size={16} className="text-gray-500" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Map View Placeholder */}
        {viewMode === 'map' && (
          <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col items-center justify-center min-h-96">
            <Map size={64} className="text-gray-300 mb-4" />
            <p className="text-gray-500">Map view would display a world map with highlighted export destinations</p>
          </div>
        )}
        
        {/* Globe View Placeholder */}
        {viewMode === 'globe' && (
          <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col items-center justify-center min-h-96">
            <Globe size={64} className="text-gray-300 mb-4" />
            <p className="text-gray-500">Globe view would display a 3D visualization of worldwide export data</p>
          </div>
        )}
      </div>
    </div>
  );
}