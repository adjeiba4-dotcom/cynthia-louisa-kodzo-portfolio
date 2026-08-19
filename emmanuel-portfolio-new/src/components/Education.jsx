function Education() {
  const education = [
    {
      title: "Nursing Education",
      institution: "College of Nursing and Midwifery, Keta",
      description:
        "Completed professional nursing education and training at the College of Nursing and Midwifery, Keta, preparing for professional nursing practice and patient-centered healthcare."
    },
    {
      title: "Secondary Education",
      institution: "Dzosec",
      description:
        "Completed secondary education at Dzosec, providing the academic foundation for further professional education and nursing training."
    }
  ];

  return (
    <section className="education" id="education">
      <h2>Education</h2>

      <div className="education-grid">
        {education.map((item) => (
          <div className="education-card" key={item.institution}>
            <h3>{item.title}</h3>
            <h4>{item.institution}</h4>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;