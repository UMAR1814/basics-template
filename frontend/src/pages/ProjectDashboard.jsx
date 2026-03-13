import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_BASE = "http://localhost:5000";

const ProjectDashboard = ({ embedded = false }) => {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({ title: "", description: "", status: "pending" });
  const [editingId, setEditingId] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [uploadFile, setUploadFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();
  const stored = JSON.parse(localStorage.getItem("user"));

  const api = axios.create({
    baseURL: `${API_BASE}/api/projects`,
    headers: { Authorization: `Bearer ${stored?.token}` },
  });

  const fetchProjects = async () => {
    try {
      const res = await api.get("/");
      setProjects(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch projects");
    }
  };

  const fetchProjectById = async (id) => {
    try {
      const res = await api.get(`/${id}`);
      setSelectedProject(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch project");
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      let projectId = editingId;
      if (editingId) {
        await api.put(`/${editingId}`, formData);
        setEditingId(null);
      } else {
        const res = await api.post("/", formData);
        projectId = res.data._id;
      }

      if (uploadFile && projectId) {
        const fd = new FormData();
        fd.append("file", uploadFile);
        await api.post(`/${projectId}/upload`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setUploadFile(null);
      }

      setFormData({ title: "", description: "", status: "pending" });
      setShowForm(false);
      fetchProjects();
    } catch (err) {
      setError(err.response?.data?.message || "Operation failed");
    }
  };

  const handleEdit = (project) => {
    setEditingId(project._id);
    setFormData({
      title: project.title,
      description: project.description,
      status: project.status,
    });
    setSelectedProject(null);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ title: "", description: "", status: "pending" });
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      await api.delete(`/${id}`);
      if (selectedProject && selectedProject._id === id) setSelectedProject(null);
      fetchProjects();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete project");
    }
  };

  const handleFileUpload = async (e, projectId) => {
    e.preventDefault();
    if (!uploadFile) return;
    const targetId = projectId || selectedProject?._id;
    if (!targetId) return;
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", uploadFile);
      await api.post(`/${targetId}/upload`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setUploadFile(null);
      e.target.reset();
      if (selectedProject) fetchProjectById(selectedProject._id);
      fetchProjects();
    } catch (err) {
      setError(err.response?.data?.message || "File upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteFile = async (fileId) => {
    if (!window.confirm("Delete this file?")) return;
    try {
      await api.delete(`/${selectedProject._id}/files/${fileId}`);
      fetchProjectById(selectedProject._id);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete file");
    }
  };

  const getStatusColor = (status) => {
    if (status === "completed") return "bg-emerald-100 text-emerald-700";
    if (status === "in-progress") return "bg-blue-100 text-blue-700";
    return "bg-amber-100 text-amber-700";
  };

  const getStatusDot = (status) => {
    if (status === "completed") return "bg-emerald-400";
    if (status === "in-progress") return "bg-blue-400";
    return "bg-amber-400";
  };

  const canCreate = stored.role === "admin" || stored.role === "manager";
  const canEdit = stored.role === "admin" || stored.role === "manager";
  const isAdmin = stored.role === "admin";

  // ─── Project Detail View ───
  if (selectedProject) {
    const isOwner = selectedProject.createdBy?._id === stored._id;
    const canUpload = isOwner || canEdit;
    const canDeleteFile = isOwner || isAdmin;

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={"w-3 h-3 rounded-full " + getStatusDot(selectedProject.status)}></div>
              <h1 className="text-2xl font-bold text-gray-800">{selectedProject.title}</h1>
            </div>
            <button
              onClick={() => setSelectedProject(null)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            >
              ← Back to List
            </button>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {error && (
            <div className="mb-6 text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm">
              {error}
            </div>
          )}

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Description</h3>
                <p className="text-gray-700 leading-relaxed">{selectedProject.description}</p>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">Status</h3>
                  <span className={"inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize " + getStatusColor(selectedProject.status)}>
                    {selectedProject.status}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">Created By</h3>
                  <p className="text-gray-700">{selectedProject.createdBy?.name || "Unknown"}</p>
                </div>
              </div>
            </div>
          </div>

          {canUpload && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Upload File</h3>
              <form onSubmit={(e) => handleFileUpload(e, selectedProject._id)} className="flex items-center gap-4">
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.gif,.pdf,.doc,.docx,.txt"
                  onChange={(e) => setUploadFile(e.target.files[0])}
                  required
                  className="flex-1 text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                />
                <button
                  type="submit"
                  disabled={uploading}
                  className="px-5 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {uploading ? "Uploading..." : "Upload"}
                </button>
              </form>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">
                Files ({selectedProject.files?.length || 0})
              </h3>
            </div>
            {selectedProject.files && selectedProject.files.length > 0 ? (
              <ul className="divide-y divide-gray-100">
                {selectedProject.files.map((file) => {
                  const isImage = /\.(jpg|jpeg|png|gif)$/i.test(file.fileName);
                  return (
                    <li key={file._id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition">
                      <div className="flex items-center gap-3">
                        <div className={"w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold " + (isImage ? "bg-purple-100 text-purple-600" : "bg-gray-100 text-gray-500")}>
                          {isImage ? "IMG" : "DOC"}
                        </div>
                        <a
                          href={API_BASE + "/" + file.filePath}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-600 hover:text-indigo-800 font-medium text-sm hover:underline"
                        >
                          {file.fileName}
                        </a>
                      </div>
                      {canDeleteFile && (
                        <button
                          onClick={() => handleDeleteFile(file._id)}
                          className="text-sm text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition font-medium"
                        >
                          Remove
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="px-6 py-8 text-center text-gray-400">No files uploaded yet.</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ─── Project List View (Cards) ───
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Projects</h1>
            <p className="text-sm text-gray-500 mt-1">{projects.length} project{projects.length !== 1 ? "s" : ""}</p>
          </div>
          <div className="flex items-center gap-3">
            {canCreate && (
              <button
                onClick={() => { setShowForm(!showForm); setEditingId(null); setFormData({ title: "", description: "", status: "pending" }); }}
                className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition"
              >
                {showForm ? "Close Form" : "+ New Project"}
              </button>
            )}
            {!embedded && (
              <button
                onClick={() => { localStorage.removeItem("user"); navigate("/login"); }}
                className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm">
            {error}
          </div>
        )}

        {canCreate && showForm && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              {editingId ? "Edit Project" : "Create New Project"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="title"
                  placeholder="Project Title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-white"
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <textarea
                name="description"
                placeholder="Project Description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
              />
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Attach File (optional)
                </label>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.gif,.pdf,.doc,.docx,.txt"
                  onChange={(e) => setUploadFile(e.target.files[0])}
                  className="text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                />
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
                >
                  {editingId ? "Update Project" : "Create Project"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="px-6 py-2.5 text-gray-700 bg-gray-100 font-semibold rounded-lg hover:bg-gray-200 transition"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {projects.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="text-gray-500 text-lg">No projects found.</p>
            {canCreate && (
              <p className="text-gray-400 text-sm mt-1">Click "+ New Project" to get started.</p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {projects.map((p) => {
              const thumbnail = p.files?.find((f) => /\.(jpg|jpeg|png|gif)$/i.test(f.fileName));
              return (
                <div
                  key={p._id}
                  className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-72"
                >
                  {/* Full Background */}
                  {thumbnail ? (
                    <img
                      src={API_BASE + "/" + thumbnail.filePath}
                      alt={p.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <div className={"absolute inset-0 bg-gradient-to-br " + (
                      p.status === "completed" ? "from-emerald-400 to-teal-600" :
                      p.status === "in-progress" ? "from-blue-400 to-indigo-600" :
                      "from-amber-400 to-orange-600"
                    )}></div>
                  )}

                  {/* Dark overlay for readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

                  {/* Status Badge */}
                  <div className="absolute top-3 right-3 z-10">
                    <span className={"px-2.5 py-1 rounded-full text-xs font-bold capitalize shadow-md backdrop-blur-md " + (
                      p.status === "completed" ? "bg-emerald-500/80 text-white" :
                      p.status === "in-progress" ? "bg-blue-500/80 text-white" :
                      "bg-amber-500/80 text-white"
                    )}>
                      {p.status}
                    </span>
                  </div>

                  {/* Content on top */}
                  <div className="relative z-10 h-full flex flex-col justify-end p-4">
                    <h3
                      className="text-base font-bold text-white cursor-pointer transition mb-1 leading-snug drop-shadow-sm group-hover:text-indigo-200"
                      onClick={() => fetchProjectById(p._id)}
                    >
                      {p.title}
                    </h3>

                    <p className="text-xs text-gray-200 leading-relaxed mb-3" style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                      {p.description}
                    </p>

                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-bold border border-white/30" style={{ fontSize: "10px" }}>
                          {p.createdBy?.name?.charAt(0).toUpperCase() || "?"}
                        </div>
                        <span className="text-xs text-gray-200 font-medium">{p.createdBy?.name || "Unknown"}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-300">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                        </svg>
                        <span>{p.files?.length || 0}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => fetchProjectById(p._id)}
                        className="flex-1 text-center py-1.5 text-xs font-semibold text-white bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-lg transition border border-white/20"
                      >
                        View
                      </button>
                      {canEdit && (
                        <button
                          onClick={() => handleEdit(p)}
                          className="flex-1 text-center py-1.5 text-xs font-semibold text-white bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-lg transition border border-white/20"
                        >
                          Edit
                        </button>
                      )}
                      {isAdmin && (
                        <button
                          onClick={() => handleDelete(p._id)}
                          className="flex-1 text-center py-1.5 text-xs font-semibold text-red-300 bg-red-500/20 backdrop-blur-sm hover:bg-red-500/30 rounded-lg transition border border-red-400/30"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDashboard;
