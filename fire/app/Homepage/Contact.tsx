'use client'
import React from 'react'

const contactLinks = [
  {
    id: 'email',
    label: 'Email',
    value: 'Mohdfazil1802@gmail.com',
    href: 'mailto:Mohdfazil1802@gmail.com',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: 'from-rose-500 to-pink-600',
    hoverBg: 'hover:bg-rose-50 dark:hover:bg-rose-900/20',
    hoverBorder: 'hover:border-rose-300 dark:hover:border-rose-700',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Connect on LinkedIn',
    href: '[ADD YOUR LINKEDIN URL]',
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: 'from-blue-600 to-blue-700',
    hoverBg: 'hover:bg-blue-50 dark:hover:bg-blue-900/20',
    hoverBorder: 'hover:border-blue-300 dark:hover:border-blue-700',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'View my repositories',
    href: '[ADD YOUR GITHUB URL]',
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
      </svg>
    ),
    color: 'from-slate-700 to-slate-900',
    hoverBg: 'hover:bg-slate-50 dark:hover:bg-slate-700/50',
    hoverBorder: 'hover:border-slate-400 dark:hover:border-slate-500',
  },
  {
    id: 'phone',
    label: 'Phone',
    value: '+91 9003519707',
    href: 'tel:+919003519707',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    color: 'from-emerald-500 to-teal-600',
    hoverBg: 'hover:bg-emerald-50 dark:hover:bg-emerald-900/20',
    hoverBorder: 'hover:border-emerald-300 dark:hover:border-emerald-700',
  },
]

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-white dark:bg-slate-800"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section heading */}
        <div className="mb-14 text-center">
          <p className="text-indigo-600 dark:text-indigo-400 text-xs font-semibold tracking-[0.3em] uppercase mb-2">
            Say Hello
          </p>
          <h2 className="text-4xl font-extrabold text-slate-800 dark:text-white">
            Get in Touch
          </h2>
          <div className="mt-4 mx-auto w-14 h-1 bg-indigo-600 rounded-full" />
          <p className="mt-5 text-slate-500 dark:text-slate-400 text-base max-w-lg mx-auto leading-relaxed">
            I&apos;m open to Data Analyst roles, internship opportunities, and project collaborations.
            Feel free to reach out — I&apos;d love to connect!
          </p>
        </div>

        {/* Contact cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {contactLinks.map((link) => (
            <a
              key={link.id}
              id={`contact-${link.id}`}
              href={link.href}
              target={link.id !== 'phone' && link.id !== 'email' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className={`group flex items-center gap-4 p-5 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 ${link.hoverBg} ${link.hoverBorder}`}
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center text-white shadow-md flex-shrink-0`}>
                {link.icon}
              </div>
              {/* Text */}
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">
                  {link.label}
                </p>
                <p className="text-slate-700 dark:text-slate-200 font-semibold text-sm truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {link.value}
                </p>
              </div>
              {/* Arrow */}
              <svg className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-indigo-400 transition-colors ml-auto flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          ))}
        </div>

        {/* Footer note */}
        <p className="mt-12 text-center text-slate-400 dark:text-slate-500 text-sm">
          Based in <span className="font-medium text-slate-600 dark:text-slate-300">Chennai, Tamil Nadu, India</span> · Available for remote & hybrid roles
        </p>
      </div>
    </section>
  )
}
