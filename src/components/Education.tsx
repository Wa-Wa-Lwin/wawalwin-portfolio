interface EducationItem {
  degree: string
  institution: string
  achievement?: string
  imagePlaceholder: string
}

interface LanguageSkill {
  language: string
  level: string
}

interface TechnicalSkill {
  category: string
  skills: string[]
}

const educationHistory: EducationItem[] = [
  {
    degree: "B.Sc.(Hons) in Computing - 1st Class Honors - 3.9GPA",
    institution: "University of Greenwich | KMD Institute",
    achievement: "1st Class Honors",
    imagePlaceholder: "greenwich_degree_sample.png"
  },
  {
    degree: "Level 5 Diploma In Computing",
    institution: "NCC Education | KMD Institute",
    imagePlaceholder: "ncc_level5_sample.png"
  },
  {
    degree: "Level 4 Diploma In Computing",
    institution: "NCC Education | KMD Institute",
    imagePlaceholder: "ncc_level4_sample.png"
  }
]

const languages: LanguageSkill[] = [
  { language: "English", level: "C1 (Advanced)" },
  { language: "Myanmar", level: "Native" },
  { language: "Thai", level: "Basic" },
  { language: "Japanese / Korean", level: "Basic" }
]

const technicalSkills: TechnicalSkill[] = [
  {
    category: "Frontend Development",
    skills: ["React", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"]
  },
  {
    category: "Backend Development",
    skills: ["Node.js", "Laravel", "PHP", "C#", "ASP.NET"]
  },
  {
    category: "Databases",
    skills: ["MySQL", "Data Verse", "SharePoint"]
  },
  {
    category: "Low-Code Platforms",
    skills: ["PowerApps", "Power Automate", "Power Platform", "SharePoint"]
  },
  {
    category: "E-commerce",
    skills: ["Magento", "Custom Extensions", "Payment Integration"]
  },
  {
    category: "Tools & Others",
    skills: ["Git", "System Design", "Database Design", "Project Management"]
  }
]

export function Education() {
  return (
    <section id="education" className="section-padding bg-gray-50 dark:bg-gray-900">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Education & Skills
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            My academic background and technical expertise
          </p>
        </div>

        {/* Education Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Education
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {educationHistory.map((education, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
              >
                <div className="bg-gray-100 dark:bg-gray-700 h-32 flex items-center justify-center">
                  <span className="text-gray-500 dark:text-gray-400 text-sm text-center px-4">
                    {education.imagePlaceholder}
                  </span>
                </div>
                <div className="p-6">
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {education.degree}
                  </h4>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                    {education.institution}
                  </p>
                  {education.achievement && (
                    <span className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">
                      {education.achievement}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Skills Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Technical Skills
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {technicalSkills.map((skillCategory, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6"
              >
                <h4 className="text-lg font-bold text-primary-600 dark:text-primary-400 mb-4">
                  {skillCategory.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skillCategory.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Languages Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Languages
          </h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto">
            {languages.map((language, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 text-center"
              >
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {language.language}
                </h4>
                <p className="text-primary-600 dark:text-primary-400 font-medium">
                  {language.level}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Hobbies Section */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Personal Interests
          </h3>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-8 max-w-2xl mx-auto">
            <div className="flex flex-wrap justify-center gap-4">
              <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full font-medium">
                🎻 Violin Playing
              </span>
              <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full font-medium">
                📺 Korean Series
              </span>
              <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full font-medium">
                🎵 K-Pop Music
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}