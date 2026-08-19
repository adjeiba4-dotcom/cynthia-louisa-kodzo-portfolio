function Certifications() {
  const certifications = [
    {
      title: "Registered Nurse",
      description:
        "Registered Nurse with professional nursing education, clinical exposure, and practical experience in healthcare delivery."
    },
    {
      title: "Microsoft Excel Certificate",
      description:
        "Certificate in Microsoft Excel, supporting digital organization, documentation, data handling, and administrative tasks."
    }
  ];

  return (
    <section className="certifications" id="certifications">
      <h2>Certifications & Professional Credentials</h2>

      <div className="cert-grid">
        {certifications.map((certification) => (
          <div className="cert-card" key={certification.title}>
            <h3>{certification.title}</h3>
            <p>{certification.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;