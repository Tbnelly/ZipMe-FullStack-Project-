import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function PublicProfile() {
  const { username } = useParams();
  const [userData, setUserData] = useState(null);
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProfile();
  }, [username]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      
      // Get user info
      const userResponse = await axios.get(`http://localhost:5000/api/users/${username}`);
      setUserData(userResponse.data);

      // Get user's links
      const linksResponse = await axios.get(
        `http://localhost:5000/api/links/user/${username}`
      );
      setLinks(linksResponse.data);
    } catch (err) {
      setError("User not found");
      console.error("Error fetching profile:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-900 to-purple-800 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-900 to-purple-800 flex items-center justify-center">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-12 border border-white/20 text-center">
          <h1 className="text-3xl font-bold text-white mb-4">404</h1>
          <p className="text-purple-200 text-xl">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 to-purple-800 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Profile Header */}
        <div className="text-center mb-12">
          {userData?.profile?.avatar && (
            <img
              src={userData.profile.avatar}
              alt={`${userData.firstName} ${userData.lastName}`}
              className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-white shadow-xl object-cover"
            />
          )}
          
          <h1 className="text-4xl font-bold text-white mb-2">
            {userData?.firstName} {userData?.lastName}
          </h1>
          
          <p className="text-xl text-purple-200 mb-4">@{userData?.username}</p>
          
          {userData?.profile?.bio && (
            <p className="text-purple-100 max-w-lg mx-auto">
              {userData.profile.bio}
            </p>
          )}
        </div>

        {/* Links */}
        <div className="space-y-4">
          {links.length === 0 ? (
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-12 text-center border border-white/20">
              <p className="text-white text-lg">No links to display yet</p>
            </div>
          ) : (
            links.map((link) => (
              <a
                key={link._id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 hover:scale-105 transition-all duration-200"
              >
                <div className="flex items-center gap-4">
                  {link.image && (
                    <img
                      src={link.image}
                      alt={link.title}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-1">
                      {link.title}
                    </h3>
                    <p className="text-purple-200 text-sm">{link.content}</p>
                  </div>
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </div>
              </a>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-purple-300">
            Create your own page on{" "}
            <a href="/" className="text-white font-bold hover:underline">
              ZipMe
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}