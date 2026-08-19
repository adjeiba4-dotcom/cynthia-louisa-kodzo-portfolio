function Skills() {
  const skills = [
    {
      name: "Patient Care",
      description:
        "Committed to compassionate, respectful, and patient-centered care."
    },
    {
      name: "Clinical Nursing Practice",
      description:
        "Applies nursing knowledge and professional standards in clinical practice."
    },
    {
      name: "Patient Communication",
      description:
        "Communicates respectfully and effectively with patients, families, and colleagues."
    },
    {
      name: "Teamwork",
      description:
        "Works collaboratively with healthcare professionals to support quality patient care."
    },
    {
      name: "Professional Ethics",
      description:
        "Values confidentiality, accountability, respect, responsibility, and professional conduct."
    },
    {
      name: "Documentation",
      description:
        "Understands the importance of accurate and responsible clinical documentation."
    },
    {
      name: "Microsoft Excel",
      description:
        "Certified in Microsoft Excel with practical computer and data-handling skills."
    },
    {
      name: "Time Management",
      description:
        "Organized and intentional about responsibilities, priorities, and professional development."
    }
  ];

  return (
    <section className="skills" id="skills">
      <h2>Professional Skills</h2>

      <p className="section-intro">
        A combination of nursing, interpersonal, organizational, and digital
        skills developed through education, clinical exposure, volunteer
        service, and professional practice.
      </p>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <h3>{skill.name}</h3>
            <p>{skill.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;