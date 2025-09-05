export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-blue-600 to-pink-500 flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 mx-auto bg-white bg-opacity-20 rounded-2xl flex items-center justify-center animate-pulse">
          <div className="w-8 h-8 bg-white rounded-lg animate-spin"></div>
        </div>
        <div className="space-y-2">
          <div className="h-4 bg-white bg-opacity-20 rounded w-32 mx-auto animate-pulse"></div>
          <div className="h-3 bg-white bg-opacity-10 rounded w-24 mx-auto animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
