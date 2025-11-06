import React, { useState } from "react";

export default function LoanEligibilityChecker() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [salary, setSalary] = useState("");
  const [existingEmi, setExistingEmi] = useState("");
  const [loanAmount, setLoanAmount] = useState("");
  const [result, setResult] = useState("");
  const [color, setColor] = useState("");

  const handleCheckEligibility = () => {
    if (!name || !age || !salary || !existingEmi || !loanAmount) {
      setResult("Please fill in all fields.");
      setColor("red");
      return;
    }

    const ageNum = parseInt(age);
    const salaryNum = parseFloat(salary);
    const existingEmiNum = parseFloat(existingEmi);
    const loanAmountNum = parseFloat(loanAmount);

    if (ageNum < 18 || ageNum > 70 || salaryNum <= 0 || existingEmiNum < 0 || loanAmountNum <= 0) {
      setResult("Please enter valid and realistic values.");
      setColor("red");
      return;
    }

    const proposedEmi = loanAmountNum * 0.05; // assume 5% EMI
    const dti = ((existingEmiNum + proposedEmi) / salaryNum) * 100;

    let reasons = [];

    if (ageNum < 21 || ageNum > 60) {
      reasons.push("Age must be between 21 and 60.");
    }
    if (dti > 60) {
      reasons.push("Debt-to-Income ratio exceeds 60%.");
    }
    if (loanAmountNum > 10 * salaryNum) {
      reasons.push("Requested loan exceeds 10× Monthly Salary.");
    }

    if (reasons.length === 0) {
      setResult(`✅ Congratulations ${name}, you are eligible for the loan!`);
      setColor("green");
    } else {
      setResult(`❌ Not Eligible: ${reasons.join(" ")}`);
      setColor("red");
    }
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "40px auto",
        padding: "20px",
        border: "2px solid #ccc",
        borderRadius: "15px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        fontFamily: "Arial",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#333" }}>Loan Eligibility Checker</h2>

      <label>Name:</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <label>Age:</label>
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        placeholder="Enter your age"
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <label>Monthly Salary:</label>
      <input
        type="number"
        value={salary}
        onChange={(e) => setSalary(e.target.value)}
        placeholder="Enter monthly salary"
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <label>Existing EMI / Debts:</label>
      <input
        type="number"
        value={existingEmi}
        onChange={(e) => setExistingEmi(e.target.value)}
        placeholder="Enter existing EMI or debts"
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <label>Loan Amount Requested:</label>
      <input
        type="number"
        value={loanAmount}
        onChange={(e) => setLoanAmount(e.target.value)}
        placeholder="Enter loan amount requested"
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <button
        onClick={handleCheckEligibility}
        style={{
          width: "100%",
          backgroundColor: "#007bff",
          color: "white",
          padding: "10px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Check Loan Eligibility
      </button>

      {result && (
        <p
          style={{
            color: color,
            marginTop: "20px",
            fontWeight: "bold",
            textAlign: "center",
          }}
        >
          {result}
        </p>
      )}
    </div>
  );
}
