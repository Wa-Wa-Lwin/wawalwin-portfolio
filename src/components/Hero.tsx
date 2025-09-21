export function Hero() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center section-padding pt-32">
      <div className="container-max">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-4xl font-bold">
              WW
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
              Wa Wa Lwin
            </h1>
            <h2 className="text-2xl md:text-3xl text-gray-600 dark:text-gray-300 mb-6">
              Mid-level Full Stack Software Developer
            </h2>
          </div>

          <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Experienced in both front-end and back-end as well as low-code platforms such as Microsoft Power Platform.
            Over 3+ years of experience, I got my hands dirty on several projects by contributing in developing
            softwares that meet the customers' needs.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12 max-w-2xl mx-auto">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-primary-600 dark:text-primary-400 mb-2">Current Role</h3>
              <p className="text-gray-700 dark:text-gray-300">
                ERP Software Developer at XenOptics Ltd, developing internal systems to streamline company operations
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-primary-600 dark:text-primary-400 mb-2">Previous Experience</h3>
              <p className="text-gray-700 dark:text-gray-300">
                Built Bank Home Loan and Car Loan System at YOMA Bank Myanmar using Power Platform
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="btn-primary inline-block text-center"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Get In Touch
            </a>
            <a
              href="#experience"
              className="btn-secondary inline-block text-center"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              View My Work
            </a>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              Chiang Mai, Thailand
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              wa.wa.winvy@gmail.com
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}