interface ExperienceItem {
  period: string
  title: string
  company: string
  description: string
  technologies?: string[]
  imagePlaceholder: string
}

const experiences: ExperienceItem[] = [
  {
    period: "2024 April - Present",
    title: "ERP Software Engineer [Low Code/Full Stack]",
    company: "XenOptics Ltd [Chiang Mai]",
    description: "Our team has 2 developers including me and we have to develop systems that help the internal operations of our company. We use Power Platform (PowerApps, Power Automate and SharePoint) to keep track of our employees' leave requests and approvals as well as reimbursements and outside working requests. Besides, we developed some full code systems using Laravel, Angular and React to build logistic shipments tracking and materials stocks management.",
    technologies: ["PowerApps", "Power Automate", "SharePoint", "Laravel", "Angular", "React"],
    imagePlaceholder: "xenoptics_work_sample.png"
  },
  {
    period: "2023 Aug - 2024 Mar",
    title: "Low/No Code Software Engineer",
    company: "YOMA BANK MYANMAR",
    description: "Our team has to develop Banking operation systems using Power platforms (PowerApps, Automate Flow, SharePoint, Data Verse). I got to learn the Power platform from scratch and got hand-on experience. We have to discuss with Product owners and build solutions for the operations inside our Bank.",
    technologies: ["PowerApps", "Power Automate", "SharePoint", "Data Verse", "React", "Node.js", "Laravel"],
    imagePlaceholder: "yoma_bank_sample.png"
  },
  {
    period: "2023 Feb - 2023 July",
    title: "Junior PHP/Magento Developer",
    company: "MYANMAR INFORMATION TECHNOLOGY LTD",
    description: "Our team developed a e-commerce system. I got to learn and became proficient in designing and developing custom Magento themes, extensions and modules(Massive Mail Sending, User Account Confirmation/Verification, Wishlist integration, Payments and Delivery functions, Excel import/export, and PDF invoice export.), to enhance website functionality and user experience.",
    technologies: ["PHP", "Magento", "MySQL", "JavaScript", "CSS"],
    imagePlaceholder: "mit_ecommerce_sample.png"
  },
  {
    period: "2022 Dec - 2023 Jan",
    title: "Junior Laravel Developer",
    company: "KMD SOFTCOM SOFTWARE HOUSE",
    description: "Our team developed a Point of Sales system. I gained experience of creating system design diagrams for the whole system (use-case, sequence, deployment, data-flow). I have writed front-end with Bootstrap and back-end with Laravel. I become a team-player and learnt problem-solving skills and critical thinking skills.",
    technologies: ["Laravel", "PHP", "Bootstrap", "MySQL"],
    imagePlaceholder: "kmd_pos_sample.png"
  },
  {
    period: "2022 Feb - 2022 Nov",
    title: "Software Developer(Intern)",
    company: "ACE DATA SYSTEMS",
    description: "Our team developed a Human Resources Management System(HRMS) web application. I gained experience of MySQL stored procedures, building UI with Bootstrap and programming back-end with C#. I had drawn flow-chart and detailed class diagrams for the system. Since this is my first job, I have learnt a lot about the software developing fundamentals and software life cycles.",
    technologies: ["C#", "MySQL", "Bootstrap", "ASP.NET"],
    imagePlaceholder: "ace_hrms_sample.png"
  }
]

export function Experience() {
  return (
    <section id="experience" className="section-padding bg-gray-50 dark:bg-gray-900">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Work Experience
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            My professional journey through various roles in software development
          </p>
        </div>

        <div className="space-y-12">
          {experiences.map((experience, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              <div className="md:flex">
                <div className="md:w-1/3 bg-gray-100 dark:bg-gray-700 flex items-center justify-center p-8">
                  <div className="text-center">
                    <div className="w-48 h-32 bg-gray-300 dark:bg-gray-600 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-gray-500 dark:text-gray-400 text-sm">
                        {experience.imagePlaceholder}
                      </span>
                    </div>
                    <div className="text-sm text-primary-600 dark:text-primary-400 font-medium">
                      {experience.period}
                    </div>
                  </div>
                </div>

                <div className="md:w-2/3 p-8">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {experience.title}
                    </h3>
                    <h4 className="text-lg text-primary-600 dark:text-primary-400 font-medium mb-4">
                      {experience.company}
                    </h4>
                  </div>

                  <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                    {experience.description}
                  </p>

                  {experience.technologies && (
                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}