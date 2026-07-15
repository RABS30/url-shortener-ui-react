export default function LoadingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm   flex flex-col items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"></div>
        
        <p className="mt-4 text-center text-sm text-gray-700 animate-pulse">
          Memproses...
        </p>
      </div>
    </div>
  );
}