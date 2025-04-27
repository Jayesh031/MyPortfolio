"use client"
import { useState } from "react"
import { contactInfo, personalInfo } from "../data/portfolio"
import * as LucideIcons from "lucide-react"

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState({ type: "", message: "" })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = "Name is required"

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = "Invalid email address"
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required"
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message should be at least 10 characters"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)
    
    // Simulate form submission with a timeout
    setTimeout(() => {
      setSubmitMessage({
        type: "success",
        message: "Thank you for reaching out. I'll get back to you soon!",
      })
      
      // Reset form
      setFormData({ name: "", email: "", message: "" })
      setIsSubmitting(false)
      
      // Auto-hide message after 5 seconds
      setTimeout(() => {
        setSubmitMessage({ type: "", message: "" })
      }, 5000)
    }, 1000) // 1 second delay to simulate sending
  }

  // Dynamic icon rendering function
  const IconComponent = (iconName, size = 24) => {
    const Icon = LucideIcons[iconName]
    return Icon ? <Icon size={size} /> : null
  }

  // Get the EmailIcon component
  const EmailIcon = LucideIcons[contactInfo.emailIcon]

  // Get the LocationIcon component
  const LocationIcon = LucideIcons[contactInfo.locationIcon]

  // Get the DownloadIcon component
  const DownloadIcon = LucideIcons[personalInfo.downloadIcon]

  return (
    <section id="contact" className="py-12 sm:py-12 relative overflow-hidden bg-gradient-to-b from-white to-blue-50">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-30">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-300 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute top-1/2 -right-24 w-96 h-96 bg-blue-300 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute -bottom-24 left-1/3 w-96 h-96 bg-violet-300 rounded-full filter blur-3xl opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl text-center md:text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-2 md:mb-6 p-2">
            Let's Work Together
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 via-violet-500 to-purple-500 mx-auto mb-6 sm:mb-8 rounded-full"></div>
          <p className="text-base sm:text-lg max-w-2xl mx-auto text-slate-600 leading-relaxed">
            Have a project in mind or want to discuss potential opportunities? I'm always open to new ideas and
            collaborations.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-6 sm:gap-8 items-start max-w-6xl mx-auto">
          {/* Contact Form - Takes 3 columns on desktop */}
          <div className="md:col-span-3 bg-white rounded-2xl shadow-xl p-5 sm:p-8 backdrop-blur-sm bg-opacity-80 border border-slate-100 transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-600 text-transparent bg-clip-text">Send a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {submitMessage.message && (
                <div
                  className={`p-3 sm:p-4 rounded-xl ${
                    submitMessage.type === "success"
                      ? "bg-teal-50 text-teal-400 border border-teal-200"
                      : "bg-red-50 text-red-600 border border-red-200"
                  } animate-fade-in`}
                >
                  {submitMessage.message}
                </div>
              )}

              <div className="group">
                <label
                  htmlFor="name"
                  className="block mb-2 font-medium text-slate-700 group-focus-within:text-violet-600 transition-colors"
                >
                  Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 sm:px-5 py-3 sm:py-4 border ${errors.name ? "border-red-300" : "border-slate-200"} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-violet-500 transition-all bg-slate-50/50`}
                    placeholder="Your Name"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-red-500 text-sm flex items-center">
                      <LucideIcons.AlertCircle size={14} className="mr-1" /> {errors.name}
                    </p>
                  )}
                </div>
              </div>

              <div className="group">
                <label
                  htmlFor="email"
                  className="block mb-2 font-medium text-slate-700 group-focus-within:text-violet-600 transition-colors"
                >
                  Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 sm:px-5 py-3 sm:py-4 border ${errors.email ? "border-red-300" : "border-slate-200"} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-violet-500 transition-all bg-slate-50/50`}
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-red-500 text-sm flex items-center">
                      <LucideIcons.AlertCircle size={14} className="mr-1" /> {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="group">
                <label
                  htmlFor="message"
                  className="block mb-2 font-medium text-slate-700 group-focus-within:text-violet-600 transition-colors"
                >
                  Message
                </label>
                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`w-full px-4 sm:px-5 py-3 sm:py-4 border ${errors.message ? "border-red-300" : "border-slate-200"} resize-none h-[100px] sm:h-[130px] rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-violet-500 transition-all bg-slate-50/50`}
                    placeholder="What would you like to discuss?"
                  ></textarea>
                  {errors.message && (
                    <p className="mt-1.5 text-red-500 text-sm flex items-center">
                      <LucideIcons.AlertCircle size={14} className="mr-1" /> {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-white transition-all duration-300 relative overflow-hidden group ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""}`}
              >
                <span className="absolute inset-0 w-full h-full transition-all duration-300 bg-gradient-to-r from-sky-500 to-indigo-600 group-hover:scale-110"></span>
                <span className="relative flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <>
                      <LucideIcons.Loader2 size={18} className="animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <LucideIcons.Send size={18} /> Send Message
                    </>
                  )}
                </span>
              </button>
            </form>
          </div>

          {/* Contact Info - Takes 2 columns on desktop */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-5 sm:p-8 backdrop-blur-sm bg-opacity-80 border border-slate-100 transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="flex items-start">
                <div className="bg-gradient-to-br from-blue-500 to-violet-500 text-white p-3 rounded-xl mr-4 sm:mr-5 shrink-0">
                  {EmailIcon && <EmailIcon size={24} />}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2 text-slate-800">Email</h3>
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${contactInfo.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 hover:text-violet-600 transition-colors inline-flex items-center group text-sm sm:text-base break-all"
                  >
                    <span>{contactInfo.email}</span>
                    <LucideIcons.ExternalLink
                      size={14}
                      className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-5 sm:p-8 backdrop-blur-sm bg-opacity-80 border border-slate-100 transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="flex items-start">
                <div className="bg-gradient-to-br from-violet-500 to-purple-500 text-white p-3 rounded-xl mr-4 sm:mr-5 shrink-0">
                  {LocationIcon && <LocationIcon size={24} />}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2 text-slate-800">Location</h3>
                  <p className="text-slate-600 text-sm sm:text-base">{contactInfo.location}</p>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">Available for remote work worldwide</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-5 sm:p-8 backdrop-blur-sm bg-opacity-80 border border-slate-100 transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-5 text-slate-800">Connect With Me</h3>

              <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-5 sm:mb-6">
                {contactInfo.socials.map((social) => {
                  const SocialIcon = LucideIcons[social.icon]
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      className="aspect-square rounded-xl flex items-center justify-center bg-slate-100 text-slate-600 hover:text-white transition-all duration-300 group relative overflow-hidden"
                      aria-label={social.platform}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="absolute inset-0 w-full h-full transition-all duration-300 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-blue-500 via-violet-500 to-purple-500 transform group-hover:scale-100 scale-0"></span>
                      {SocialIcon && <SocialIcon size={20} className="relative z-10 h-6 w-6" />}
                    </a>
                  )
                })}
              </div>

              <div className="mt-4">
                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="w-full py-3 rounded-xl font-medium transition-all duration-300 inline-flex items-center justify-center gap-2 relative overflow-hidden group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="absolute inset-0 w-full h-full transition-all duration-300 border-2 border-violet-500 rounded-xl group-hover:bg-gradient-to-r from-sky-500 to-indigo-600"></span>
                  <span className="relative flex items-center justify-center gap-2 text-violet-600 group-hover:text-white transition-colors">
                    {DownloadIcon && <DownloadIcon size={18} />} Download Resume
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact