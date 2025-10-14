const LoadingDetail = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-pulse">
      {/* Back Button Skeleton */}
      <div className="h-10 w-24 bg-gray-200 rounded"></div>

      {/* Header Skeleton */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 p-8">
          {/* Flag Skeleton */}
          <div className="h-64 bg-gray-200 rounded-lg"></div>

          {/* Info Skeleton */}
          <div className="space-y-6">
            <div>
              <div className="h-10 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-6 bg-gray-200 rounded w-1/2"></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-20 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Details & Map Skeleton */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 h-80">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 h-80">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingDetail;

