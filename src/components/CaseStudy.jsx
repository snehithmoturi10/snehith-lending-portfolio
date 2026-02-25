import React from "react";

const CaseStudy = ({ title, context, role, solution, impact }) => {
  return (
    <div className="case-card">
      <h3>{title}</h3>

      <div className="section-label">Business Context</div>
      <p>{context}</p>

      <div className="section-label">Role & Contribution</div>
      <ul>
        {role.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <div className="section-label">Solution Approach</div>
      <ul>
        {solution.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <div className="impact-box">
        <strong>Impact:</strong> {impact}
      </div>
    </div>
  );
};

export default CaseStudy;
