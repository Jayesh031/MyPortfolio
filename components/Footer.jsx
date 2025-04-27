import React from 'react';
import { Mail, Phone, Github, Linkedin, Twitter, ChevronRight, MessageCircle } from 'lucide-react';

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <footer className="relative w-full overflow-hidden">
            {/* Decorative background */}
            <div className="absolute inset-0 bg-white">
                <div className="absolute top-0 left-0 h-full w-full">
                    <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-blue-200 blur-xl opacity-30"></div>
                    <div className="absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-violet-200 blur-xl opacity-20"></div>
                    <div className="absolute top-1/3 right-1/4 h-48 w-48 rounded-full bg-indigo-100 blur-lg opacity-20"></div>
                </div>
            </div>

            {/* New curved wave divider */}


            {/* Main content */}
            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12 border-t-4 border-blue-400">
                <div className="grid grid-cols-1 gap-8 md:gap-10 md:grid-cols-12">
                    {/* Brand section - left side */}
                    <div className="md:col-span-5 lg:col-span-4">
                        <h2 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">Jayesh R. Ambekar</h2>

                        <p className="mt-3 sm:mt-4 text-gray-600">Creating exceptional digital experiences with passion and precision.</p>

                        {/* Contact info */}
                        <div className="mt-6 sm:mt-8 space-y-3">
                            <a
                                href={`https://mail.google.com/mail/?view=cm&fs=1&to=jayeshambekar@gmail.com`}
                                target='_blank'
                                className="group flex items-center text-gray-700 transition-all hover:text-blue-600">
                                <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                                    <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
                                </div>
                                <span className="ml-3 text-sm sm:text-base break-all">jayeshambekar@gmail.com</span>
                            </a>

                            <a href="tel:+917058296579" className="group flex items-center text-gray-700 transition-all hover:text-blue-600">
                                <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                                    <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                                </div>
                                <span className="ml-3 text-sm sm:text-base">+917058296579</span>
                            </a>
                        </div>

                        {/* Social links */}
                        <div className="mt-6 sm:mt-8 flex space-x-4">
                            <a href="https://github.com/Jayesh031"
                                target='_blank'
                                className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-all hover:bg-violet-500 hover:scale-110">
                                <Github className="h-4 w-4 sm:h-5 sm:w-5" />
                            </a>
                            <a href="#"
                                target='_blank'
                                className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-all hover:bg-violet-500 hover:scale-110">
                                <Linkedin className="h-4 w-4 sm:h-5 sm:w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Right side - Quick links */}
                    <div className="md:col-span-7 lg:col-span-8 mt-8 md:mt-0">
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {/* Quick links column 1 */}
                            <div>
                                <h3 className="text-base sm:text-lg font-bold text-gray-900">Navigation</h3>
                                <ul className="mt-3 sm:mt-4 space-y-2 sm:space-y-3">
                                    {['Home', 'About', 'Projects', 'Testimonials', 'Contact'].map((item) => (
                                        <li key={item}>
                                            <a href="#" className="group flex items-center text-sm sm:text-base text-gray-600 transition-all hover:text-blue-600">
                                                <ChevronRight className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4 text-blue-400 group-hover:text-blue-600" />
                                                {item}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Quick links column 2 */}
                            <div>
                                <h3 className="text-base sm:text-lg font-bold text-gray-900">Services</h3>
                                <ul className="mt-3 sm:mt-4 space-y-2 sm:space-y-3">
                                    {[
                                        'Web Development',
                                        'UI/UX Design',
                                        'Analytical Dashboards',
                                        'Data Analysis',
                                        'Consulting'
                                    ].map((item) => (
                                        <li key={item}>
                                            <a href="#" className="group flex items-center text-sm sm:text-base text-gray-600 transition-all hover:text-blue-600">
                                                <ChevronRight className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4 text-blue-400 group-hover:text-blue-600" />
                                                {item}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* WhatsApp QR Code section */}
                            <div className="sm:col-span-2 lg:col-span-1 mt-6 lg:mt-0">
                                <div className="rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-50 to-violet-50 p-4 sm:p-6 shadow-lg">
                                    <div className="flex items-center space-x-2 sm:space-x-3">
                                        <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-violet-400 text-white">
                                            <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                                        </div>
                                        <h3 className="text-base sm:text-lg font-bold text-gray-900">Quick WhatsApp</h3>
                                    </div>

                                    <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-gray-600">Scan to chat with me directly:</p>

                                    {/* QR Code placeholder */}
                                    <div className="mt-3 sm:mt-4 flex justify-center">
                                        <div className="relative h-24 w-24 sm:h-32 sm:w-32 overflow-hidden rounded-lg border-4 border-white shadow-md">
                                            <img
                                                src="/Whatsapp_QR.jpg"
                                                alt="WhatsApp QR Code"
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                    </div>

                                    <div className="mt-3 sm:mt-4 text-center">
                                        <p className="text-xs sm:text-sm text-gray-600">Or click to open chat:</p>
                                        <a
                                            href="https://wa.me/917058296579"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-2 inline-flex items-center rounded-full bg-gradient-to-r from-blue-500 to-violet-400 px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium text-white shadow-md transition-all hover:shadow-lg hover:scale-105"
                                        >
                                            <MessageCircle className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                                            Message Me
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom section with accent */}
                <div className="mt-12 sm:mt-16">
                    <div className="flex flex-col items-center justify-between border-t border-gray-200 pt-6 sm:pt-8 md:flex-row">
                        <p className="text-xs sm:text-sm text-gray-600">© {new Date().getFullYear()} Jayesh Ambekar's Portfolio. All rights reserved.</p>

                        <div className="mt-4 flex space-x-4 sm:space-x-6 md:mt-0">
                            <a href="#" className="text-xs sm:text-sm text-gray-600 hover:text-blue-600">Privacy</a>
                            <a href="#" className="text-xs sm:text-sm text-gray-600 hover:text-blue-600">Terms</a>
                            <a href="#" className="text-xs sm:text-sm text-gray-600 hover:text-blue-600">Cookies</a>
                        </div>
                    </div>

                    {/* Accent bar */}
                    <div className="mt-6 sm:mt-8 h-1 sm:h-2 w-full overflow-hidden rounded-full bg-gray-100">
                        <div className="h-full w-full bg-gradient-to-r from-blue-500 via-violet-500 to-blue-500 bg-size-200 animate-gradient-x"></div>
                    </div>
                </div>
            </div>
        </footer>
    );
}