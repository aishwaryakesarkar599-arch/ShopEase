function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 px-6 text-center">
      <h1 className="text-8xl font-bold text-blue-600">404</h1>

      <h2 className="text-2xl font-semibold text-gray-800 mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-500 mt-3">
        Oops! The page you are looking for doesn't exist.
      </p>

      <a
        href="/"
        className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Back to Home
      </a>
    </div>
  );
}

export default NotFound;