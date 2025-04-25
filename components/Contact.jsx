'use client'
import { useState } from 'react';
import { contactInfo, personalInfo } from '../data/portfolio';
import * as LucideIcons from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message should be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      // Replace 'YOUR_WEB3FORMS_ACCESS_KEY' with your actual Web3Forms access key
      const formData = new FormData(e.target);
      formData.append('access_key', 'e925732e-9490-455e-aa97-b112f863752a');
      
      // const response = await fetch('https://api.web3forms.com/submit', {
      //   method: 'POST',
      //   body: formData
      // });

      const response = await fetch('/api/submit', {  // Use relative path to your Next.js API route
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json();

      if (data.success) {
        setSubmitMessage({
          type: 'success',
          message: 'Thank you for reaching out. I\'ll get back to you soon!'
        });
        // Reset form
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error(data.message || 'Failed to send message');
      }
    } catch (error) {
      setSubmitMessage({
        type: 'error',
        message: 'Could not send your message. Please try again later.'
      });
    } finally {
      setIsSubmitting(false);
      // Auto-hide message after 5 seconds
      setTimeout(() => {
        setSubmitMessage({ type: '', message: '' });
      }, 5000);
    }
  };

  // Dynamic icon rendering function
  const IconComponent = (iconName, size = 24) => {
    const Icon = LucideIcons[iconName];
    return Icon ? <Icon size={size} /> : null;
  };

  // Get the EmailIcon component
  const EmailIcon = LucideIcons[contactInfo.emailIcon];

  // Get the LocationIcon component
  const LocationIcon = LucideIcons[contactInfo.locationIcon];

  // Get the DownloadIcon component
  const DownloadIcon = LucideIcons[personalInfo.downloadIcon];

  return (
    <section id="contact" className="py-10 md:py-10 bg-gradient-to-br from-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 relative inline-block">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600">
              Get In Touch
            </span>
          </h2>
          <div className="w-28 md:w-24 h-1 bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 mx-auto mb-6 md:mb-4 rounded"></div>
          <p className="text-lg max-w-2xl mx-auto text-gray-600">
            Have a project in mind or want to discuss potential opportunities? Feel free to reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center md:px-8 px-2">
          <div className="bg-white rounded-xl shadow-lg p-8 transform transition hover:shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              {submitMessage.message && (
                <div className={`p-4 rounded-lg ${submitMessage.type === 'success'
                    ? 'bg-green-50 text-green-600 border border-green-200'
                    : 'bg-red-50 text-red-600 border border-red-200'
                  }`}>
                  {submitMessage.message}
                </div>
              )}

              {/* Hidden fields for Web3Forms */}
              <input type="hidden" name="subject" value="New Contact Form Submission" />
              <input type="hidden" name="from_name" value="Portfolio Contact Form" />
              <input type="hidden" name="redirect" value="false" />

              <div>
                <label htmlFor="name" className="block mb-2 font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400`}
                  placeholder="Your Name"
                />
                {errors.name && (
                  <p className="mt-1 text-red-500 text-sm">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block mb-2 font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400`}
                  placeholder="your.email@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-red-500 text-sm">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block mb-2 font-medium text-gray-700">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className={`w-full px-4 py-3 border ${errors.message ? 'border-red-500' : 'border-gray-300'} resize-none h-[150px] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400`}
                  placeholder="What would you like to discuss?"
                ></textarea>
                {errors.message && (
                  <p className="mt-1 text-red-500 text-sm">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`bg-gradient-to-r from-sky-500 to-indigo-600 text-white px-8 py-3 rounded-lg font-medium transition transform hover:translate-y-[-2px] hover:shadow-lg w-full ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-md p-6 flex items-start transform transition hover:shadow-lg">
              <div className="text-blue-500 mr-6">
                {EmailIcon && <EmailIcon size={28} />}
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Email</h3>
                <p className="text-gray-600">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${contactInfo.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-purple-600 transition-colors"
                  >
                    {contactInfo.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 flex items-start transform transition hover:shadow-lg">
              <div className="text-blue-500 mr-6">
                {LocationIcon && <LocationIcon size={28} />}
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Location</h3>
                <p className="text-gray-600">{contactInfo.location}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 transform transition hover:shadow-lg">
              <h3 className="text-xl font-semibold mb-4">Connect With Me</h3>
              <div className="flex gap-4">
                {contactInfo.socials.map((social) => {
                  const SocialIcon = LucideIcons[social.icon];
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      className="bg-blue-50 h-12 w-12 rounded-full flex items-center justify-center text-gray-600 hover:text-purple-600 hover:bg-purple-50 transition-colors"
                      aria-label={social.platform}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {SocialIcon && <SocialIcon size={20} />}
                    </a>
                  );
                })}
              </div>

              <div className="mt-6">
                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white px-6 py-2 rounded-lg font-medium transition-colors inline-flex items-center gap-2"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {DownloadIcon && <DownloadIcon size={18} />} Download Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;