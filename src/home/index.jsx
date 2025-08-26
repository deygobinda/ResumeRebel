import Header from '@/components/custom/Header'
import { AtomIcon, Edit, Share2 } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      <Header />

      <section className="z-50 dark:bg-gray-900">
        <div className="py-10 px-6 mx-auto max-w-screen-xl text-center lg:py-14 lg:px-10">
          {/* Hero */}
          <h1 className="mb-4 text-3xl font-extrabold tracking-tight leading-snug text-gray-900 md:text-4xl lg:text-5xl dark:text-white">
            Build Your Resume <span className="text-primary">With AI</span>
          </h1>
          <p className="mb-6 text-base font-medium text-gray-600 lg:text-lg sm:px-12 xl:px-32 dark:text-gray-400">
            Effortlessly craft a standout resume with our AI-powered builder
          </p>

          <a
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary/90 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-900"
          >
            Get Started
            <svg
              className="ml-2 w-4 h-4"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 
                010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 
                11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 
                0 010-1.414z"
                clipRule="evenodd"
              ></path>
            </svg>
          </a>

          {/* How it Works */}
          <div className="mt-10">
            <h2 className="font-bold text-2xl text-gray-900">How it Works?</h2>
            <p className="mt-1 text-sm text-gray-500">
              Create your resume in just 3 easy steps
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Step 1 */}
            <div className="flex flex-col items-center rounded-xl border border-gray-200 bg-white p-6 shadow-md transition hover:border-primary/40 hover:shadow-lg">
              <AtomIcon className="h-8 w-8 text-primary" strokeWidth={2.5} />
              <h3 className="mt-4 text-base font-semibold text-gray-900">
                Write Prompt
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Start by describing your details in natural language
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center rounded-xl border border-gray-200 bg-white p-6 shadow-md transition hover:border-primary/40 hover:shadow-lg">
              <Edit className="h-8 w-8 text-primary" strokeWidth={2.5} />
              <h3 className="mt-4 text-base font-semibold text-gray-900">
                Edit Form
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Customize and refine your resume content
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center rounded-xl border border-gray-200 bg-white p-6 shadow-md transition hover:border-primary/40 hover:shadow-lg">
              <Share2 className="h-8 w-8 text-primary" strokeWidth={2.5} />
              <h3 className="mt-4 text-base font-semibold text-gray-900">
                Share & Accept
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Export, share, and start tracking responses
              </p>
            </div>
          </div>

          {/* Final CTA */}
          <div className="mt-8">
            <Link
              to="/auth/sign-in"
              className="inline-block rounded-lg bg-primary px-6 py-2 text-sm font-semibold text-white transition hover:bg-primary/90 focus:outline-none focus:ring-4 focus:ring-primary/50"
            >
              Get Started Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
