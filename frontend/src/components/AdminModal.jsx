import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

const AdminModal = ({ isOpen, onClose, title, onSubmit, fields, initialData }) => {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      const emptyData = {};
      fields.forEach(field => {
        emptyData[field.name] = '';
      });
      setFormData(emptyData);
    }
  }, [initialData, fields]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  const handleChange = (name, value) => {
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const getValue = (name) => {
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      return formData[parent]?.[child] || '';
    }
    return formData[name] || '';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-dark-light rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map(field => (
            <div key={field.name}>
              <label className="block text-gray-300 mb-2">{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea
                  value={getValue(field.name)}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className="w-full bg-dark border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-primary focus:outline-none"
                  rows={3}
                  required={field.required}
                />
              ) : field.type === 'select' ? (
                <select
                  value={getValue(field.name)}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className="w-full bg-dark border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-primary focus:outline-none"
                  required={field.required}
                >
                  <option value="">Select {field.label}</option>
                  {field.options?.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type || 'text'}
                  value={getValue(field.name)}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className="w-full bg-dark border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-primary focus:outline-none"
                  placeholder={field.placeholder}
                  required={field.required}
                />
              )}
            </div>
          ))}

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-600 hover:bg-gray-700 py-2 rounded-lg text-white font-medium transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-primary hover:bg-secondary py-2 rounded-lg text-white font-medium transition"
            >
              Save
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminModal;