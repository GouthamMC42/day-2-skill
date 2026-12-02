import React, { useState } from "react";

type BusPassForm = {
  studentName: string;
  usn: string;
  branch: string;
  semester: string;
  phone: string;
  busRoute: string;
  boardingPoint: string;
  passType: string;
};

const initialForm: BusPassForm = {
  studentName: "",
  usn: "",
  branch: "Information Science Engineering",
  semester: "3rd Semester",
  phone: "",
  busRoute: "",
  boardingPoint: "",
  passType: "Monthly",
};

export const Mod07_StudentWorkspace: React.FC = () => {
  const [form, setForm] = useState<BusPassForm>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });

    setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(initialForm);
    setSubmitted(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f1f5f9",
        padding: "30px 20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "850px",
          margin: "0 auto",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            backgroundColor: "#0f172a",
            color: "white",
            padding: "28px",
            borderRadius: "14px 14px 0 0",
          }}
        >
          <h1 style={{ margin: 0, fontSize: "28px" }}>
            🚌 College Bus Pass Application
          </h1>

          <p style={{ marginBottom: 0, color: "#cbd5e1" }}>
            Apply for your college transportation bus pass
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "0 0 14px 14px",
            boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{ color: "#1e293b" }}>
            👨‍🎓 Student Details
          </h2>

          {/* Student Name */}
          <label style={labelStyle}>Student Name</label>

          <input
            type="text"
            name="studentName"
            value={form.studentName}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
            style={inputStyle}
          />

          {/* USN */}
          <label style={labelStyle}>USN / Student ID</label>

          <input
            type="text"
            name="usn"
            value={form.usn}
            onChange={handleChange}
            placeholder="Example: 1SJ23IS001"
            required
            style={inputStyle}
          />

          {/* Branch */}
          <label style={labelStyle}>Branch</label>

          <select
            name="branch"
            value={form.branch}
            onChange={handleChange}
            style={inputStyle}
          >
            <option>Information Science Engineering</option>
            <option>Computer Science Engineering</option>
            <option>Electronics and Communication</option>
            <option>Mechanical Engineering</option>
            <option>Civil Engineering</option>
          </select>

          {/* Semester */}
          <label style={labelStyle}>Semester</label>

          <select
            name="semester"
            value={form.semester}
            onChange={handleChange}
            style={inputStyle}
          >
            <option>1st Semester</option>
            <option>2nd Semester</option>
            <option>3rd Semester</option>
            <option>4th Semester</option>
            <option>5th Semester</option>
            <option>6th Semester</option>
            <option>7th Semester</option>
            <option>8th Semester</option>
          </select>

          {/* Phone */}
          <label style={labelStyle}>Mobile Number</label>

          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter mobile number"
            required
            style={inputStyle}
          />

          <h2 style={{ color: "#1e293b", marginTop: "30px" }}>
            🚌 Bus Details
          </h2>

          {/* Bus Route */}
          <label style={labelStyle}>Bus Route</label>

          <select
            name="busRoute"
            value={form.busRoute}
            onChange={handleChange}
            required
            style={inputStyle}
          >
            <option value="">Select Bus Route</option>
            <option>Route 01 - Bangalore City</option>
            <option>Route 02 - Yeshwanthpur</option>
            <option>Route 03 - Rajajinagar</option>
            <option>Route 04 - Vijayanagar</option>
            <option>Route 05 - Kengeri</option>
            <option>Route 06 - Electronic City</option>
          </select>

          {/* Boarding Point */}
          <label style={labelStyle}>Boarding Point</label>

          <input
            type="text"
            name="boardingPoint"
            value={form.boardingPoint}
            onChange={handleChange}
            placeholder="Enter your boarding point"
            required
            style={inputStyle}
          />

          {/* Pass Type */}
          <label style={labelStyle}>Bus Pass Type</label>

          <select
            name="passType"
            value={form.passType}
            onChange={handleChange}
            style={inputStyle}
          >
            <option>Monthly</option>
            <option>Quarterly</option>
            <option>Half-Yearly</option>
            <option>Yearly</option>
          </select>

          {/* BUTTONS */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              marginTop: "25px",
            }}
          >
            <button
              type="submit"
              style={{
                flex: 1,
                padding: "14px",
                border: "none",
                borderRadius: "8px",
                backgroundColor: "#2563eb",
                color: "white",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              🚌 Apply for Bus Pass
            </button>

            <button
              type="button"
              onClick={handleReset}
              style={{
                padding: "14px 25px",
                border: "none",
                borderRadius: "8px",
                backgroundColor: "#dc2626",
                color: "white",
                fontSize: "15px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              🔄 Reset
            </button>
          </div>
        </form>

        {/* SUCCESS MESSAGE */}
        {submitted && (
          <div
            style={{
              marginTop: "20px",
              backgroundColor: "#ecfdf5",
              border: "2px solid #22c55e",
              borderRadius: "12px",
              padding: "22px",
              color: "#166534",
            }}
          >
            <h2 style={{ marginTop: 0 }}>
              ✅ Bus Pass Application Submitted
            </h2>

            <p>
              <strong>Student:</strong> {form.studentName}
            </p>

            <p>
              <strong>USN:</strong> {form.usn}
            </p>

            <p>
              <strong>Branch:</strong> {form.branch}
            </p>

            <p>
              <strong>Bus Route:</strong> {form.busRoute}
            </p>

            <p>
              <strong>Boarding Point:</strong> {form.boardingPoint}
            </p>

            <p>
              <strong>Pass Type:</strong> {form.passType}
            </p>

            <p style={{ fontWeight: "bold" }}>
              Your application has been recorded successfully.
            </p>
          </div>
        )}

        {/* CONCEPTS */}
        <div
          style={{
            marginTop: "20px",
            backgroundColor: "#eff6ff",
            border: "1px solid #93c5fd",
            borderRadius: "10px",
            padding: "20px",
          }}
        >
          <h3 style={{ color: "#1e40af" }}>
            💡 React Concepts Used
          </h3>

          <ul>
            <li>
              <b>useState()</b> – stores student and bus pass details.
            </li>
            <li>
              <b>Controlled Inputs</b> – input values are controlled by React.
            </li>
            <li>
              <b>onChange</b> – updates form data when the user types/selects.
            </li>
            <li>
              <b>onSubmit</b> – handles the application submission.
            </li>
            <li>
              <b>e.preventDefault()</b> – prevents page refresh.
            </li>
            <li>
              <b>Conditional Rendering</b> – displays the success message after submission.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const labelStyle: React.CSSProperties = {
  display: "block",
  marginTop: "16px",
  marginBottom: "7px",
  fontWeight: "bold",
  color: "#334155",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "12px",
  border: "1px solid #cbd5e1",
  borderRadius: "7px",
  fontSize: "14px",
  outline: "none",
};