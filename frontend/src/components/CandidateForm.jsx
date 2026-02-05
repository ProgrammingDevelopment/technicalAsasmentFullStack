import { useState } from 'react';

function CandidateForm({ onSubmit, onCancel, initialData = null, darkMode }) {
    const [formData, setFormData] = useState({
        name: initialData?.name || '',
        phone: initialData?.phone || '',
        position: initialData?.position || '',
        status: initialData?.status || 'New'
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
        if (!formData.position.trim()) newErrors.position = 'Position is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            onSubmit(formData);
        }
    };

    return (
        <div className="glass-card p-4 sm:p-6 mb-4 sm:mb-6 fade-in">
            <h2 className="text-lg sm:text-xl font-semibold text-theme-primary mb-4 sm:mb-6 flex items-center gap-2">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
                Add New Candidate
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {/* Name Field */}
                    <div>
                        <label className="block text-theme-secondary text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                            Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter candidate name"
                            className={`input-field text-sm sm:text-base ${errors.name ? 'border-red-500 focus:ring-red-500' : ''}`}
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>

                    {/* Phone Field */}
                    <div>
                        <label className="block text-theme-secondary text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                            Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="e.g., +62 812 3456 7890"
                            className={`input-field text-sm sm:text-base ${errors.phone ? 'border-red-500 focus:ring-red-500' : ''}`}
                        />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>

                    {/* Position Field */}
                    <div>
                        <label className="block text-theme-secondary text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                            Position <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="position"
                            value={formData.position}
                            onChange={handleChange}
                            placeholder="e.g., Frontend Developer"
                            className={`input-field text-sm sm:text-base ${errors.position ? 'border-red-500 focus:ring-red-500' : ''}`}
                        />
                        {errors.position && <p className="text-red-500 text-xs mt-1">{errors.position}</p>}
                    </div>

                    {/* Status Field */}
                    <div>
                        <label className="block text-theme-secondary text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                            Status
                        </label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="input-field cursor-pointer text-sm sm:text-base"
                        >
                            <option value="New">🆕 New</option>
                            <option value="Contacted">📞 Contacted</option>
                            <option value="Interested">⭐ Interested</option>
                            <option value="Rejected">❌ Rejected</option>
                        </select>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-4 pt-2 sm:pt-4">
                    <button
                        type="button"
                        onClick={onCancel}
                        className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-sm sm:text-base font-medium transition-all duration-300 ${darkMode
                                ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                    >
                        Cancel
                    </button>
                    <button type="submit" className="btn-primary text-sm sm:text-base">
                        <span className="flex items-center justify-center gap-2">
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            Save Candidate
                        </span>
                    </button>
                </div>
            </form>
        </div>
    );
}

export default CandidateForm;
