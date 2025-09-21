export function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            I'm always interested in new opportunities and collaborations
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Contact Information */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary-600 dark:text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                    <p className="text-lg font-medium text-gray-900 dark:text-white">Chiang Mai, Thailand</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary-600 dark:text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                    <a
                      href="mailto:wa.wa.winvy@gmail.com"
                      className="text-lg font-medium text-primary-600 dark:text-primary-400 hover:underline"
                    >
                      wa.wa.winvy@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary-600 dark:text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">LinkedIn</p>
                    <a
                      href="https://www.linkedin.com/in/wa-wa-lwin"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-medium text-primary-600 dark:text-primary-400 hover:underline"
                    >
                      linkedin.com/in/wa-wa-lwin
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  Professional Summary
                </h4>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Mid-level Full Stack Software Developer with 3+ years of experience in both
                  traditional development and low-code platforms. Currently based in Chiang Mai,
                  Thailand, working on ERP solutions and internal systems.
                </p>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg shadow-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">
                Let's Work Together
              </h3>

              <p className="text-primary-100 mb-8 leading-relaxed">
                I'm always open to discussing new opportunities, interesting projects,
                or potential collaborations. Whether you need full-stack development,
                low-code solutions, or technical consulting, I'd love to hear from you.
              </p>

              <div className="space-y-4">
                <a
                  href="mailto:wa.wa.winvy@gmail.com"
                  className="block w-full bg-white text-primary-600 font-medium py-3 px-6 rounded-lg text-center hover:bg-gray-100 transition-colors"
                >
                  Send Email
                </a>

                <a
                  href="https://www.linkedin.com/in/wa-wa-lwin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-primary-800 text-white font-medium py-3 px-6 rounded-lg text-center hover:bg-primary-900 transition-colors"
                >
                  Connect on LinkedIn
                </a>
              </div>

              <div className="mt-8 pt-8 border-t border-primary-400">
                <p className="text-primary-100 text-sm text-center">
                  Available for freelance projects and full-time opportunities
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}