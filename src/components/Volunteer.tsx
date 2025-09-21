interface VolunteerItem {
  period: string
  title: string
  organization: string
  description: string
  imagePlaceholder: string
}

const volunteerExperiences: VolunteerItem[] = [
  {
    period: "2021 Feb - 2021 Aug",
    title: "Member of Outgoing Exchange Team",
    organization: "AIESEC In Southeast Yangon",
    description: "Our team had to do both virtual and physical campaign to attract potential customers for our Outgoing Exchange Programs.",
    imagePlaceholder: "aiesec_outgoing_sample.png"
  },
  {
    period: "2022 Feb - 2023 Jan",
    title: "Vice President of Finance and Legality Team",
    organization: "AIESEC In Southeast Yangon",
    description: "My responsibility was to ensure sustainability in my Local Committee. I had to do Budgeting and Accounting for all operations inside my committee. Moreover, I had to keep track of the operation teams and their performance while doing internal audit to maintain integrity.",
    imagePlaceholder: "aiesec_vp_finance_sample.png"
  },
  {
    period: "2021 Aug - 2022 Jan",
    title: "Member of Marketing Team",
    organization: "AIESEC In Southeast Yangon",
    description: "Our team had mainly focused on social media marketing for all operations from our committee. We also had to do market research. I had learnt how creativity played an important part in content creating such as blogs, posters, videos.",
    imagePlaceholder: "aiesec_marketing_sample.png"
  },
  {
    period: "2020 Aug - 2021 Jan",
    title: "Member of Finance and Legality Team",
    organization: "AIESEC In Southeast Yangon",
    description: "My responsibility was to help my Vice President by creating Knowledge sharing sessions inside my committee about how to do their tasks aligning with the rules and regulations of AIESEC. Moreover, I had to do market research and risk management plans for all operations inside my committee. Lastly, I had to track whether all members are acting legally within our organization.",
    imagePlaceholder: "aiesec_finance_member_sample.png"
  },
  {
    period: "2021 Feb - 2021 Aug",
    title: "Finance Education Manager",
    organization: "AIESEC In Myanmar",
    description: "I had to prepare and give knowledge sharing sessions related to Finance and Governance through Zoom to the whole organization. Moreover, I created weekly social media contents to share within our internal group.",
    imagePlaceholder: "aiesec_finance_education_sample.png"
  }
]

export function Volunteer() {
  return (
    <section id="volunteer" className="section-padding">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Volunteer Experience
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            My leadership and teamwork journey through AIESEC
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {volunteerExperiences.map((experience, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="bg-gray-100 dark:bg-gray-700 h-48 flex items-center justify-center">
                <span className="text-gray-500 dark:text-gray-400 text-sm text-center px-4">
                  {experience.imagePlaceholder}
                </span>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <div className="text-sm text-primary-600 dark:text-primary-400 font-medium mb-2">
                    {experience.period}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {experience.title}
                  </h3>
                  <h4 className="text-md text-primary-600 dark:text-primary-400 font-medium mb-3">
                    {experience.organization}
                  </h4>
                </div>

                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                  {experience.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-primary-800 dark:text-primary-300 mb-4">
              Leadership & Impact
            </h3>
            <p className="text-primary-700 dark:text-primary-300 leading-relaxed">
              Through my volunteer experiences with AIESEC, I developed strong leadership, financial management,
              and marketing skills. I learned to work with diverse teams, manage budgets, create educational content,
              and ensure organizational compliance while contributing to youth development programs.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}