import { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: '',
    liveLink: '',
    githubLink: '',
    imageUrl: ''
  });

  const fetchProjects = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/projects`);
      setProjects(res.data);
    } catch (err) {
      toast.error("Failed to load projects");
    }
  };

  useEffect(() => { fetchProjects(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const config = { headers: { Authorization: `Bearer ${token}` } };

    try {
      if (isEditing) {
        await axios.put(`${import.meta.env.VITE_API_URL}/projects/${editId}`, formData, config);
        toast.success('Project Updated!');
      } else {
        await axios.post(`${import.meta.env.VITE_API_URL}/projects`, formData, config);
        toast.success('Project Added!');
      }
      
      // Reset Form
      setFormData({ title: '', description: '', technologies: '', liveLink: '', githubLink: '', imageUrl: '' });
      setIsEditing(false);
      fetchProjects();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Action Failed');
    }
  };

  const handleEdit = (proj) => {
    setIsEditing(true);
    setEditId(proj._id);
    setFormData({
      title: proj.title,
      description: proj.description,
      technologies: proj.technologies.join(','),
      liveLink: proj.liveLink || '',
      githubLink: proj.githubLink || '',
      imageUrl: proj.imageUrl || ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteProject = async (id) => {
    const token = localStorage.getItem('token');
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await axios.delete(`${import.meta.env.VITE_API_URL}/projects/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Deleted');
        fetchProjects();
      } catch (err) {
        toast.error("Delete failed");
      }
    }
  };

  return (
    <div className="pt-24 pb-20 px-6 max-w-6xl mx-auto min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">
          {isEditing ? 'Edit' : 'Control'} <span className="text-accent-cyan">Center</span>
        </h1>
        {isEditing && (
          <button 
            onClick={() => { setIsEditing(false); setFormData({ title: '', description: '', technologies: '', liveLink: '', githubLink: '', imageUrl: '' }); }}
            className="text-sm bg-slate-500 text-white px-4 py-2 rounded-lg"
          >
            Cancel Edit
          </button>
        )}
      </div>
      
      {/* Dynamic Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12 p-8 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold">Project Title</label>
          <input value={formData.title} type="text" placeholder="e.g. Job Board App" className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800 outline-none focus:ring-2 ring-accent-cyan" onChange={(e)=>setFormData({...formData, title: e.target.value})} required />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold">Technologies (comma separated)</label>
          <input value={formData.technologies} type="text" placeholder="React, Node, MongoDB" className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800 outline-none focus:ring-2 ring-accent-cyan" onChange={(e)=>setFormData({...formData, technologies: e.target.value})} required />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold">Live Demo Link</label>
          <input value={formData.liveLink} type="url" placeholder="https://..." className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800 outline-none focus:ring-2 ring-accent-cyan" onChange={(e)=>setFormData({...formData, liveLink: e.target.value})} />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold">GitHub Repository</label>
          <input value={formData.githubLink} type="url" placeholder="https://github.com/..." className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800 outline-none focus:ring-2 ring-accent-cyan" onChange={(e)=>setFormData({...formData, githubLink: e.target.value})} />
        </div>

        <div className="flex flex-col gap-2 md:col-span-2">
          <label className="text-sm font-semibold">Image URL</label>
          <input value={formData.imageUrl} type="text" placeholder="https://image-link.com/..." className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800 outline-none focus:ring-2 ring-accent-cyan" onChange={(e)=>setFormData({...formData, imageUrl: e.target.value})} />
        </div>

        <div className="flex flex-col gap-2 md:col-span-2">
          <label className="text-sm font-semibold">Description</label>
          <textarea value={formData.description} rows="4" placeholder="Briefly describe the project..." className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800 outline-none focus:ring-2 ring-accent-cyan" onChange={(e)=>setFormData({...formData, description: e.target.value})} required />
        </div>

        <button className="md:col-span-2 bg-accent-cyan text-white p-4 rounded-xl font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-accent-cyan/30">
          {isEditing ? 'Save Changes' : 'Publish Project'}
        </button>
      </form>

      {/* Project Management List */}
      <h2 className="text-2xl font-bold mb-4">Existing Projects</h2>
      <div className="grid gap-4">
        {projects.length === 0 ? <p className="text-slate-500">No projects found. Add your first one!</p> : projects.map(proj => (
          <div key={proj._id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-accent-cyan transition-colors">
            <div>
              <h3 className="font-bold text-xl">{proj.title}</h3>
              <p className="text-sm text-accent-cyan font-mono">{Array.isArray(proj.technologies) ? proj.technologies.join(' • ') : proj.technologies}</p>
            </div>
            <div className="flex gap-4 mt-4 sm:mt-0">
              <button onClick={() => handleEdit(proj)} className="text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 px-4 py-2 rounded-lg transition-colors">Edit</button>
              <button onClick={() => deleteProject(proj._id)} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 px-4 py-2 rounded-lg transition-colors">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;