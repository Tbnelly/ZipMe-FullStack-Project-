import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../utils/api";

export default function Profile() {
  const [formData, setFormData] = useState({
    bio: "",
    avatar: "",
    theme: "purple"
  });
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user") || "{}");
    setUser(userData);
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get("/users/me");
      if (response.data.profile) {
        setFormData(response.data.profile);
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.put("/users/profile", formData);
      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 to-purple-800">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
          <h1 className="text-3xl font-bold text-white mb-2">Profile Settings</h1>
          <p className="text-purple-200 mb-8">Customize your profile appearance</p>

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="block text-white text-sm font-semibold mb-2">
                Bio
              </label>
              <textarea
                name="bio"
                placeholder="Tell people about yourself..."
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
                rows="4"
                value={formData.bio}
                onChange={handleChange}
              />
            </div>

            <div className="mb-6">
              <label className="block text-white text-sm font-semibold mb-2">
                Avatar URL
              </label>
              <input
                type="url"
                name="avatar"
                placeholder="https://example.com/avatar.jpg"
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
                value={formData.avatar}
                onChange={handleChange}
              />
              {formData.avatar && (
                <img
                  src={formData.avatar}
                  alt="Preview"
                  className="mt-4 w-24 h-24 rounded-full object-cover border-2 border-white"
                />
              )}
            </div>

            <div className="mb-8">
              <label className="block text-white text-sm font-semibold mb-2">
                Theme
              </label>
              <select
                name="theme"
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
                value={formData.theme}
                onChange={handleChange}
              >
                <option value="purple" className="text-gray-900">Purple</option>
                <option value="blue" className="text-gray-900">Blue</option>
                <option value="green" className="text-gray-900">Green</option>
                <option value="pink" className="text-gray-900">Pink</option>
              </select>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-all disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="flex-1 bg-white/20 text-white py-3 rounded-lg font-semibold hover:bg-white/30 transition-all"
              >
                Back to Dashboard
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}