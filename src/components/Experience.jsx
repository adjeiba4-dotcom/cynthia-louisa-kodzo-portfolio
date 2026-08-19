function Experience() {
  const experiences = [
    {
      period: "Current",
      title: "Registered Nurse",
      company: "St. Anthony Hospital, Dzodze",
      description:
        "Currently working as a Registered Nurse at St. Anthony Hospital, Dzodze, contributing to patient care and professional healthcare delivery."
    },
    {
      period: "1 Year",
      title: "Volunteer Nurse",
      company: "Ho Regional Hospital",
      description:
        "Gained one year of practical experience through volunteer service at Ho Regional Hospital, developing valuable exposure to the hospital environment, patient care, teamwork, and professional nursing practice."
    }
  ];

  return (
    <section className="experience" id="experience">
      <h2>Professional Experience</h2>

      <p className="section-intro">
        My professional journey combines nursing education, clinical
        experience, volunteer service, and a commitment to continuous
        professional growth.
      </p>

      <div className="timeline">
        {experiences.map((exp) => (
          <div
            className="timeline-item"
            key={`${exp.title}-${exp.company}`}
          >
            <div className="timeline-date">
              {exp.period}
            </div>

            <div className="timeline-card">
              <h3>{exp.title}</h3>
              <h4>{exp.company}</h4>
              <p>{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;