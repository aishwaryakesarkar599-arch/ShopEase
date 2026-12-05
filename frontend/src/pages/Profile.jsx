import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


function Profile() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('access');
    if (!token) {
      navigate('/login');
      return;
    }
    fetch('http://127.0.0.1:8000/api/profile/', {
      headers: {
        authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to load profile. Please login again.');
        }
        return response.json();
      })
      .then((data) => setUser(data))
      .catch((err) => setError(err.message));
  }, []);
  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-md text-center w-full max-w-md">
        <h1 className="text-3xl font-bold text-blue-600">
          My Profile
        </h1>

        {error && (
          <p className="text-red-600 mt-4">{error}</p>
        )}

        {user && (
          <div className="mt-6 space-y-3">
            <p className="text-gray-700">
              <strong>Username:</strong> {user.username}
            </p>
            <p className="text-gray-700">
              <strong>Email:</strong> {user.email}
            </p>
            <p className="text-green-600 font-semibold">
              {user.message}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;
