import React, { useState } from 'react';
import { X, Mail, MessageSquare, UserRound, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ContactFormProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const ContactForm: React.FC<ContactFormProps> = ({
  isOpen = true,
  onClose,
}) => {
  const navigate = useNavigate();

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      navigate(-1); // works for direct URL access
    }
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');

    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });

    handleClose();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 p-4"
      style={{ background: '#000A35D9' }}
      onClick={handleBackdropClick}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-8 pt-8 pb-6 border-b border-gray-100 relative">
          <button
            onClick={handleClose}
            type="button"
            className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
          <h2 className="text-2xl font-bold text-[#C69A31] pr-10">
            Contact Us
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Get in touch with our team
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-8 py-6 space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-[#000A35] mb-2">
              <UserRound className="inline mr-2 text-[#C69A31]" size={16} />
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C69A31]"
              placeholder="Enter your full name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-[#000A35] mb-2">
              <Mail className="inline mr-2 text-[#C69A31]" size={16} />
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C69A31]"
              placeholder="Enter your email"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-[#000A35] mb-2">
              <Phone className="inline mr-2 text-[#C69A31]" size={16} />
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C69A31]"
              placeholder="Enter your phone number"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-[#000A35] mb-2">
              <MessageSquare className="inline mr-2 text-[#C69A31]" size={16} />
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C69A31] resize-none"
              placeholder="Enter your message"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-[#C69A31] text-white font-semibold py-3 rounded-lg mt-6"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
