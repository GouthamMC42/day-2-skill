import React, { useState } from "react";

type FormData = {
  upiId: string;
  amount: string;
  note: string;
};

type Errors = {
  upiId?: string;
  amount?: string;
};

const initialForm: FormData = {
  upiId: "",
  amount: "",
  note: "",
};

export const Mod08_StudentWorkspace: React.FC = () => {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [success, setSuccess] = useState(false);

  const validateForm = (values: FormData): Errors => {
    const newErrors: Errors = {};

    // UPI ID validation
    const upiPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+$/;

    if (!values.upiId.trim()) {
      newErrors.upiId = "UPI ID is required.";
    } else if (!upiPattern.test(values.upiId.trim())) {
      newErrors.upiId = "Enter a valid UPI ID. Example: student@upi";
    }

    // Amount validation
    if (!values.amount.trim()) {
      newErrors.amount = "Amount is required.";
    } else if (Number(values.amount) <= 0) {
      newErrors.amount = "Amount must be greater than ₹0.";
    }

    return newErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    const updatedForm = {
      ...form,
      [name]: value,
    };

    setForm(updatedForm);
    setSuccess(false);

    if (touched[name]) {
      setErrors(validateForm(updatedForm));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const fieldName = e.target.name;

    setTouched({
      ...touched,
      [fieldName]: true,
    });

    setErrors(validateForm(form));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm(form);

    setErrors(validationErrors);
    setTouched({
      upiId: true,
      amount: true,
    });

    if (Object.keys(validationErrors).length === 0) {
      setSuccess(true);
    }
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
    setTouched({});
    setSuccess(false);
  };

  const hasError = (field: keyof Errors) => {
    return touched[field] && errors[field];
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #eef2ff 0%, #f8fafc 50%, #ecfeff 100%)",
        padding: "35px 20px",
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
            background: "linear-gradient(135deg, #312e81, #4f46e5)",
            color: "white",
            padding: "30px",
            borderRadius: "18px 18px 0 0",
            boxShadow: "0 8px 25px rgba(79, 70, 229, 0.25)",
          }}
        >
          <div
            style={{
              fontSize: "42px",
              marginBottom: "8px",
            }}
          >
            💸
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: "30px",
            }}
          >
            UPI Money Transfer
          </h1>

          <p
            style={{
              marginBottom: 0,
              color: "#e0e7ff",
            }}
          >
            Fast, simple and validated digital payment
          </p>
        </div>

        {/* MAIN CARD */}
        <div
          style={{
            backgroundColor: "#ffffff",
            padding: "30px",
            borderRadius: "0 0 18px 18px",
            boxShadow: "0 8px 30px rgba(15, 23, 42, 0.10)",
          }}
        >
          {/* BALANCE */}
          <div
            style={{
              backgroundColor: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              padding: "18px",
              marginBottom: "25px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <p
                style={{
                  margin: 0,
                  color: "#64748b",
                  fontSize: "13px",
                }}
              >
                Available Balance
              </p>

              <h2
                style={{
                  margin: "5px 0 0",
                  color: "#0f172a",
                }}
              >
                ₹25,000.00
              </h2>
            </div>

            <div
              style={{
                backgroundColor: "#dcfce7",
                color: "#166534",
                padding: "8px 14px",
                borderRadius: "20px",
                fontSize: "13px",
                fontWeight: "bold",
              }}
            >
              ● Secure
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* UPI ID */}
            <label style={labelStyle}>
              Receiver UPI ID
            </label>

            <div style={{ position: "relative" }}>
              <span style={iconStyle}>@</span>

              <input
                type="text"
                name="upiId"
                value={form.upiId}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="example@upi"
                style={{
                  ...inputStyle,
                  paddingLeft: "42px",
                  borderColor: hasError("upiId")
                    ? "#dc2626"
                    : "#cbd5e1",
                }}
              />
            </div>

            {hasError("upiId") && (
              <p style={errorStyle}>
                ❌ {errors.upiId}
              </p>
            )}

            {/* AMOUNT */}
            <label style={labelStyle}>
              Transfer Amount
            </label>

            <div style={{ position: "relative" }}>
              <span style={iconStyle}>₹</span>

              <input
                type="number"
                name="amount"
                value={form.amount}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter amount"
                min="1"
                style={{
                  ...inputStyle,
                  paddingLeft: "42px",
                  borderColor: hasError("amount")
                    ? "#dc2626"
                    : "#cbd5e1",
                }}
              />
            </div>

            {hasError("amount") && (
              <p style={errorStyle}>
                ❌ {errors.amount}
              </p>
            )}

            {/* QUICK AMOUNT */}
            <div
              style={{
                display: "flex",
                gap: "8px",
                marginTop: "12px",
                flexWrap: "wrap",
              }}
            >
              {[100, 500, 1000, 2000].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    setForm({
                      ...form,
                      amount: String(value),
                    });
                    setSuccess(false);
                  }}
                  style={{
                    padding: "8px 15px",
                    borderRadius: "20px",
                    border: "1px solid #c7d2fe",
                    backgroundColor: "#eef2ff",
                    color: "#3730a3",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  ₹{value}
                </button>
              ))}
            </div>

            {/* NOTE */}
            <label style={labelStyle}>
              Payment Note
              <span
                style={{
                  color: "#94a3b8",
                  fontWeight: "normal",
                }}
              >
                {" "}
                (Optional)
              </span>
            </label>

            <textarea
              name="note"
              value={form.note}
              onChange={handleChange}
              placeholder="What's this payment for?"
              rows={3}
              style={{
                ...inputStyle,
                resize: "vertical",
              }}
            />

            {/* PAYMENT PREVIEW */}
            <div
              style={{
                marginTop: "22px",
                padding: "20px",
                borderRadius: "12px",
                background:
                  "linear-gradient(135deg, #f8fafc, #eef2ff)",
                border: "1px solid #c7d2fe",
              }}
            >
              <h3
                style={{
                  marginTop: 0,
                  color: "#312e81",
                }}
              >
                🔍 Payment Preview
              </h3>

              <div style={rowStyle}>
                <span>Receiver</span>
                <strong>
                  {form.upiId || "Not entered"}
                </strong>
              </div>

              <div style={rowStyle}>
                <span>Amount</span>
                <strong>
                  ₹{form.amount ? Number(form.amount).toFixed(2) : "0.00"}
                </strong>
              </div>

              <div style={rowStyle}>
                <span>Note</span>
                <strong>
                  {form.note || "No note"}
                </strong>
              </div>
            </div>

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
                  borderRadius: "9px",
                  background:
                    "linear-gradient(135deg, #4f46e5, #7c3aed)",
                  color: "white",
                  fontSize: "16px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                🔐 Validate & Transfer
              </button>

              <button
                type="button"
                onClick={handleReset}
                style={{
                  padding: "14px 24px",
                  border: "none",
                  borderRadius: "9px",
                  backgroundColor: "#e2e8f0",
                  color: "#334155",
                  fontSize: "15px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                Reset
              </button>
            </div>
          </form>

          {/* SUCCESS */}
          {success && (
            <div
              style={{
                marginTop: "25px",
                padding: "22px",
                borderRadius: "12px",
                backgroundColor: "#ecfdf5",
                border: "2px solid #22c55e",
                color: "#166534",
              }}
            >
              <h2 style={{ marginTop: 0 }}>
                ✅ Payment Ready
              </h2>

              <p>
                Your UPI ID and amount have passed validation.
              </p>

              <div
                style={{
                  backgroundColor: "white",
                  borderRadius: "8px",
                  padding: "15px",
                  marginTop: "12px",
                }}
              >
                <p>
                  <strong>Receiver:</strong> {form.upiId}
                </p>

                <p>
                  <strong>Amount:</strong> ₹
                  {Number(form.amount).toFixed(2)}
                </p>

                <p>
                  <strong>Note:</strong>{" "}
                  {form.note || "No note"}
                </p>
              </div>
            </div>
          )}

          {/* REACT CONCEPTS */}
          <div
            style={{
              marginTop: "25px",
              padding: "20px",
              backgroundColor: "#eff6ff",
              border: "1px solid #93c5fd",
              borderRadius: "12px",
            }}
          >
            <h3
              style={{
                marginTop: 0,
                color: "#1e40af",
              }}
            >
              💡 React Concepts Used
            </h3>

            <ul style={{ lineHeight: "1.8" }}>
              <li>
                <b>useState()</b> – stores form data and errors.
              </li>

              <li>
                <b>Controlled Inputs</b> – input values are managed by React.
              </li>

              <li>
                <b>onChange</b> – updates values while typing.
              </li>

              <li>
                <b>onBlur</b> – validates fields after interaction.
              </li>

              <li>
                <b>Validation</b> – checks UPI ID and amount.
              </li>

              <li>
                <b>Conditional Rendering</b> – displays errors and success.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const labelStyle: React.CSSProperties = {
  display: "block",
  marginTop: "18px",
  marginBottom: "7px",
  fontWeight: "bold",
  color: "#1e293b",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "13px",
  border: "1px solid #cbd5e1",
  borderRadius: "8px",
  fontSize: "15px",
  outline: "none",
};

const errorStyle: React.CSSProperties = {
  color: "#dc2626",
  fontSize: "13px",
  fontWeight: "bold",
  marginTop: "6px",
};

const iconStyle: React.CSSProperties = {
  position: "absolute",
  left: "14px",
  top: "50%",
  transform: "translateY(-50%)",
  color: "#4f46e5",
  fontWeight: "bold",
  fontSize: "18px",
};

const rowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  gap: "15px",
  padding: "9px 0",
  borderBottom: "1px solid #e2e8f0",
};