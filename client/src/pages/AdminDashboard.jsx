import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Toast from '../components/Toast';
import { 
    LogOut, User as UserIcon, Mail, Shield, TrendingUp, 
    Users, Plus, Pencil, Trash2, X, Sun, Moon, LayoutDashboard, Settings
} from 'lucide-react';

const AdminDashboard = () => {
    // FIX: Destructure the correct variables from AuthContext
    const { user, logout, token } = useContext(AuthContext);
    const navigate = useNavigate();

    const [usersList, setUsersList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
    
    // Toast state
    const [toast, setToast] = useState({ message: '', type: '' });
    
    // Modal states
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    
    // Form states
    const [selectedUser, setSelectedUser] = useState(null);
    const [formData, setFormData] = useState({ name: '', email: '', role: 'user', password: '' });

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
    };

    const fetchUsers = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const res = await axios.get('http://localhost:5000/api/users', config);
            setUsersList(res.data);
            setIsLoading(false);
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to fetch users', 'error');
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (token) {
            fetchUsers();
        }
    }, [token]);

    const handleAddUser = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.post('http://localhost:5000/api/users', formData, config);
            setIsAddModalOpen(false);
            setFormData({ name: '', email: '', role: 'user', password: '' });
            fetchUsers();
            showToast('User created successfully');
        } catch (err) {
            showToast(err.response?.data?.message || 'Error adding user', 'error');
        }
    };

    const handleEditUser = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const payload = { name: formData.name, email: formData.email, role: formData.role };
            if (formData.password) payload.password = formData.password;
            
            await axios.put(`http://localhost:5000/api/users/${selectedUser._id}`, payload, config);
            setIsEditModalOpen(false);
            fetchUsers();
            showToast('User updated successfully');
        } catch (err) {
            showToast(err.response?.data?.message || 'Error updating user', 'error');
        }
    };

    const handleDeleteUser = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.delete(`http://localhost:5000/api/users/${selectedUser._id}`, config);
            setIsDeleteModalOpen(false);
            fetchUsers();
            showToast('User deleted successfully');
        } catch (err) {
            showToast(err.response?.data?.message || 'Error deleting user', 'error');
        }
    };

    const openEditModal = (u) => {
        setSelectedUser(u);
        setFormData({ name: u.name, email: u.email, role: u.role, password: '' });
        setIsEditModalOpen(true);
    };

    const openDeleteModal = (u) => {
        setSelectedUser(u);
        setIsDeleteModalOpen(true);
    };

    return (
        <div className="min-h-screen flex bg-gray-50 dark:bg-[#030308] text-gray-900 dark:text-white font-sans transition-colors duration-300">
            <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: '' })} />

            {/* Sidebar */}
            <aside className="w-64 fixed inset-y-0 left-0 bg-white dark:bg-[#0a0a0f] border-r border-gray-200 dark:border-white/5 flex flex-col transition-colors duration-300 z-50 hidden md:flex">
                <div className="p-6 flex items-center gap-3 border-b border-gray-200 dark:border-white/5">
                    <div className="w-8 h-8 rounded bg-gradient-to-br from-[#8b5cf6] to-[#3b82f6] flex items-center justify-center shadow-lg shrink-0">
                        <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-tight">TradeX <span className="text-[#8b5cf6]">AI</span></span>
                </div>

                <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
                    <Link to="/admin" className="flex items-center gap-3 px-4 py-3 bg-[#8b5cf6]/10 text-[#8b5cf6] rounded-xl font-medium transition-colors border border-[#8b5cf6]/20">
                        <LayoutDashboard className="w-5 h-5" />
                        Admin Dashboard
                    </Link>
                    <Link to="#" className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5 rounded-xl font-medium transition-colors">
                        <Users className="w-5 h-5" />
                        User Directory
                    </Link>
                    <Link to="#" className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5 rounded-xl font-medium transition-colors">
                        <Settings className="w-5 h-5" />
                        System Settings
                    </Link>
                </div>

                <div className="p-4 border-t border-gray-200 dark:border-white/5">
                    <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl font-medium transition-colors">
                        <LogOut className="w-5 h-5" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
                {/* Topbar */}
                <header className="h-16 sticky top-0 z-40 bg-white/80 dark:bg-[#0a0a0f]/80 backdrop-blur-md border-b border-gray-200 dark:border-white/5 px-4 sm:px-8 flex items-center justify-between transition-colors duration-300">
                    <h1 className="text-xl font-bold hidden sm:block">Admin Overview</h1>
                    
                    {/* Mobile Branding */}
                    <div className="flex sm:hidden items-center gap-2">
                        <div className="w-6 h-6 rounded bg-gradient-to-br from-[#8b5cf6] to-[#3b82f6] flex items-center justify-center">
                            <TrendingUp className="w-3 h-3 text-white" />
                        </div>
                        <span className="font-bold">TradeX</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center bg-gray-100 dark:bg-[#14141a] border border-gray-200 dark:border-white/5 rounded-full p-1 transition-colors duration-300">
                            <button onClick={() => setTheme('light')} className={`p-1.5 rounded-full transition-colors ${theme === 'light' ? 'bg-[#8b5cf6] text-white shadow-md' : 'text-gray-400 hover:text-gray-700'}`}>
                                <Sun className="w-4 h-4" />
                            </button>
                            <button onClick={() => setTheme('dark')} className={`p-1.5 rounded-full transition-colors ${theme === 'dark' ? 'bg-[#8b5cf6] text-white shadow-[0_0_10px_rgba(139,92,246,0.3)]' : 'text-gray-400 hover:text-gray-300'}`}>
                                <Moon className="w-4 h-4" />
                            </button>
                        </div>
                        <button onClick={handleLogout} className="sm:hidden p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg">
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                </header>

                {/* Dashboard Content */}
                <main className="p-4 sm:p-8 space-y-8 flex-1">
                    {/* Admin Profile Card */}
                    <section className="bg-white dark:bg-[#0a0a0f] rounded-2xl p-6 sm:p-8 border border-[#8b5cf6]/20 shadow-sm dark:shadow-[0_0_30px_rgba(139,92,246,0.05)] transition-colors duration-300 flex flex-col sm:flex-row items-center sm:items-start gap-6 relative overflow-hidden text-center sm:text-left">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#8b5cf6]/20 to-transparent blur-3xl rounded-full -mr-20 -mt-20"></div>
                        
                        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#3b82f6] flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.4)] shrink-0 z-10 border-4 border-white dark:border-[#030308]">
                            <span className="text-2xl sm:text-3xl font-bold text-white tracking-widest">{(user?.name?.substring(0, 2) || 'AD').toUpperCase()}</span>
                        </div>

                        <div className="z-10 flex-1">
                            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 mb-2 sm:mb-4">
                                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{user?.name}</h2>
                                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#8b5cf6]/10 text-[#8b5cf6] border border-[#8b5cf6]/30 flex items-center gap-1">
                                    <Shield className="w-3 h-3" /> System Administrator
                                </span>
                            </div>
                            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-gray-500 dark:text-gray-400 text-sm">
                                <div className="flex items-center gap-2">
                                    <Mail className="w-4 h-4" />
                                    {user?.email}
                                </div>
                                <div className="flex items-center gap-2">
                                    <UserIcon className="w-4 h-4" />
                                    Admin ID: {user?._id?.substring(0, 8)}...
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* User Management Section */}
                    <section className="bg-white dark:bg-[#0a0a0f] rounded-2xl border border-gray-200 dark:border-white/5 shadow-sm dark:shadow-none overflow-hidden transition-colors duration-300">
                        <div className="p-6 border-b border-gray-200 dark:border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-[#3b82f6]/10 flex items-center justify-center">
                                    <Users className="w-5 h-5 text-[#3b82f6]" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold">User Management</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Manage {usersList.length} registered accounts</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => {
                                    setFormData({ name: '', email: '', role: 'user', password: '' });
                                    setIsAddModalOpen(true);
                                }}
                                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white rounded-xl font-medium transition-colors shadow-lg"
                            >
                                <Plus className="w-4 h-4" /> Add User
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm whitespace-nowrap">
                                <thead className="bg-gray-50 dark:bg-white/5 text-gray-500 dark:text-gray-400">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold">User</th>
                                        <th className="px-6 py-4 font-semibold">Role</th>
                                        <th className="px-6 py-4 font-semibold">Joined</th>
                                        <th className="px-6 py-4 font-semibold text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 dark:divide-white/5">
                                    {isLoading ? (
                                        <tr>
                                            <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                                                <div className="animate-spin w-6 h-6 border-2 border-[#8b5cf6] border-t-transparent rounded-full mx-auto"></div>
                                            </td>
                                        </tr>
                                    ) : usersList.length === 0 ? (
                                        <tr>
                                            <td colSpan="4" className="px-6 py-8 text-center text-gray-500">No users found.</td>
                                        </tr>
                                    ) : (
                                        usersList.map((u) => (
                                            <tr key={u._id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-[#14141a] flex items-center justify-center font-bold text-xs text-gray-600 dark:text-gray-300 border border-gray-300 dark:border-white/10 shrink-0">
                                                            {u.name.substring(0, 2).toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <div className="font-medium text-gray-900 dark:text-white">{u.name}</div>
                                                            <div className="text-gray-500 dark:text-gray-400 text-xs">{u.email}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    {u.role === 'admin' ? (
                                                        <span className="px-2 py-1 rounded-md bg-[#8b5cf6]/10 text-[#8b5cf6] text-xs font-semibold border border-[#8b5cf6]/20">Admin</span>
                                                    ) : (
                                                        <span className="px-2 py-1 rounded-md bg-[#3b82f6]/10 text-[#3b82f6] text-xs font-semibold border border-[#3b82f6]/20">User</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 text-gray-500 dark:text-gray-400 text-xs">
                                                    {new Date(u.createdAt).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <button 
                                                            onClick={() => openEditModal(u)}
                                                            className="p-2 text-gray-400 hover:text-[#3b82f6] hover:bg-[#3b82f6]/10 rounded-lg transition-colors"
                                                            title="Edit User"
                                                        >
                                                            <Pencil className="w-4 h-4" />
                                                        </button>
                                                        {u._id !== user?._id && (
                                                            <button 
                                                                onClick={() => openDeleteModal(u)}
                                                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                                                                title="Delete User"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </main>
            </div>

            {/* Modal: Add/Edit User */}
            {(isAddModalOpen || isEditModalOpen) && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white dark:bg-[#14141a] rounded-2xl border border-gray-200 dark:border-white/10 shadow-2xl w-full max-w-md overflow-hidden transform scale-100 transition-transform">
                        <div className="p-6 border-b border-gray-200 dark:border-white/5 flex justify-between items-center bg-gray-50 dark:bg-[#0a0a0f]">
                            <h3 className="text-xl font-bold">{isEditModalOpen ? 'Edit User' : 'Add New User'}</h3>
                            <button onClick={() => { setIsAddModalOpen(false); setIsEditModalOpen(false); }} className="text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <form onSubmit={isEditModalOpen ? handleEditUser : handleAddUser} className="p-6 space-y-5">
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Full Name</label>
                                <input 
                                    type="text" 
                                    value={formData.name} 
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0a0a0f] border border-gray-200 dark:border-white/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#8b5cf6]" 
                                    required 
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Email Address</label>
                                <input 
                                    type="email" 
                                    value={formData.email} 
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0a0a0f] border border-gray-200 dark:border-white/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#8b5cf6]" 
                                    required 
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Account Role</label>
                                <select 
                                    value={formData.role} 
                                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0a0a0f] border border-gray-200 dark:border-white/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#8b5cf6]"
                                >
                                    <option value="user">Standard User</option>
                                    <option value="admin">Administrator</option>
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Password {isEditModalOpen && <span className="text-gray-400 dark:text-gray-600 normal-case">(Leave blank to keep unchanged)</span>}</label>
                                <input 
                                    type="password" 
                                    value={formData.password} 
                                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0a0a0f] border border-gray-200 dark:border-white/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#8b5cf6]" 
                                    required={!isEditModalOpen} 
                                />
                            </div>
                            <div className="pt-6 flex gap-3">
                                <button type="button" onClick={() => { setIsAddModalOpen(false); setIsEditModalOpen(false); }} className="flex-1 px-4 py-3 border border-gray-300 dark:border-white/10 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors font-medium">Cancel</button>
                                <button type="submit" className="flex-1 px-4 py-3 bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] hover:from-[#7c3aed] hover:to-[#2563eb] text-white rounded-xl font-medium transition-colors shadow-lg">Save User</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal: Delete User */}
            {isDeleteModalOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white dark:bg-[#14141a] rounded-2xl border border-gray-200 dark:border-white/10 shadow-2xl w-full max-w-sm overflow-hidden p-8 text-center transform scale-100 transition-transform">
                        <div className="w-20 h-20 rounded-full bg-red-100 dark:bg-red-500/10 flex items-center justify-center mx-auto mb-6">
                            <Trash2 className="w-10 h-10 text-red-500" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3">Delete User?</h3>
                        <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">Are you absolutely sure you want to permanently delete <strong className="text-gray-900 dark:text-white">{selectedUser?.name}</strong>? This action cannot be undone.</p>
                        <div className="flex gap-3">
                            <button onClick={() => setIsDeleteModalOpen(false)} className="flex-1 px-4 py-3 border border-gray-300 dark:border-white/10 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors font-medium">Cancel</button>
                            <button onClick={handleDeleteUser} className="flex-1 px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-medium transition-colors shadow-lg">Yes, Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
