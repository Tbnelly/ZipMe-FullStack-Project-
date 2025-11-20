import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../utils/api";

export default function Dashboard() {
  const [links, setLinks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingLink, setEditingLink] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    url: "",
    content: "",
    image: ""
  });
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user") || "{}");
    setUser(userData);
    fetchLinks();
  }, []);

  const fetchLinks = async () => {
    try {
      const response = await api.get("/links");
      setLinks(response.data);
    } catch (error) {
      console.error("Error fetching links:", error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingLink) {
        await api.put(`/links/${editingLink._id}`, formData);
      } else {
        await api.post("/links", formData);
      }
      
      fetchLinks();
      setShowModal(false);
      setFormData({ title: "", url: "", content: "", image: "" });
      setEditingLink(null);
    } catch (error) {
      console.error("Error saving link:", error);
      alert("Failed to save link");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (link) => {
    setEditingLink(link);
    setFormData({
      title: link.title,
      url: link.url,
      content: link.content,
      image: link.image
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this link?")) return;

    try {
      await api.delete(`/links/${id}`);
      fetchLinks();
    } catch (error) {
      console.error("Error deleting link:", error);
      alert("Failed to delete link");
    }
  };

  const copyProfileLink = () => {
    const profileUrl = `${window.location.origin}/${user.username}`;
    navigator.clipboard.writeText(profileUrl);
    alert("Profile link copied!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 to-purple-800">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-8 border border-white/20">
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome back, {user.firstName}!
          </h1>
          <p className="text-purple-200 mb-4">Manage your links and profile</p>
          
          <div className="flex gap-4">
            <button
              onClick={() => navigate(`/${user.username}`)}
              className="bg-white text-purple-900 px-6 py-2 rounded-lg font-semibold hover:bg-purple-100 transition-all"
            >
              View Public Profile
            </button>
            <button
              onClick={copyProfileLink}
              className="bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-all"
            >
              Copy Profile Link
            </button>
          </div>
        </div>

        {/* Add Link Button */}
        <div className="mb-6">
          <button
            onClick={() => {
              setShowModal(true);
              setEditingLink(null);
              setFormData({ title: "", url: "", content: "", image: "" });
            }}
            className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-all shadow-lg"
          >
            + Add New Link
          </button>
        </div>

        {/* Links List */}
        <div className="grid gap-4">
          {links.length === 0 ? (
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-12 text-center border border-white/20">
              <p className="text-white text-lg">No links yet. Add your first link!</p>
            </div>
          ) : (
            links.map((link) => (
              <div
                key={link._id}
                className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {link.image && (
                      <img
                        src={link.image}
                        alt={link.title}
                        className="w-16 h-16 rounded-lg object-cover mb-4"
                      />
                    )}
                    <h3 className="text-xl font-bold text-white mb-2">{link.title}</h3>
                    <p className="text-purple-200 mb-2">{link.content}</p>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-300 hover:text-purple-100 break-all"
                    >
                      {link.url}
                    </a>
                  </div>
                  
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => handleEdit(link)}
                      className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-all"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(link._id)}
                      className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-6 text-purple-900">
              {editingLink ? "Edit Link" : "Add New Link"}
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g., My Instagram"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">
                  URL *
                </label>
                <input
                  type="url"
                  name="url"
                  placeholder="https://instagram.com/yourusername"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={formData.url}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">
                  Description *
                </label>
                <textarea
                  name="content"
                  placeholder="Brief description of this link"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  rows="3"
                  value={formData.content}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">
                  Image URL *
                </label>
                <input
                  type="url"
                  name="image"
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={formData.image}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-all disabled:opacity-50"
                >
                  {loading ? "Saving..." : editingLink ? "Update" : "Add Link"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingLink(null);
                    setFormData({ title: "", url: "", content: "", image: "" });
                  }}
                  className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}