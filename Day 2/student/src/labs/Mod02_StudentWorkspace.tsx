import React, { useState } from "react";

type ButtonProps = {
  children: React.ReactNode;
  onClick: () => void;
  color?: string;
};

const ActionButton: React.FC<ButtonProps> = ({
  children,
  onClick,
  color = "#2563eb",
}) => {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: color,
        color: "white",
        border: "none",
        borderRadius: "10px",
        padding: "12px 18px",
        fontWeight: "bold",
        fontSize: "14px",
        cursor: "pointer",
        boxShadow: "0 4px 10px rgba(0,0,0,0.12)",
      }}
    >
      {children}
    </button>
  );
};

type RideSummaryProps = {
  distance: number;
  fare: number;
  vehicle: string;
};

const RideSummary: React.FC<RideSummaryProps> = ({
  distance,
  fare,
  vehicle,
}) => {
  return (
    <div
      style={{
        backgroundColor: "#0f172a",
        color: "white",
        borderRadius: "16px",
        padding: "24px",
        marginTop: "22px",
      }}
    >
      <div
        style={{
          color: "#38bdf8",
          fontSize: "13px",
          fontWeight: "bold",
        }}
      >
        🚦 LIVE RIDE SUMMARY
      </div>

      <h2 style={{ margin: "8px 0" }}>
        {vehicle}
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "12px",
          marginTop: "18px",
        }}
      >
        <InfoBox
          title="Distance"
          value={`${distance} KM`}
        />

        <InfoBox
          title="Base Fare"
          value="₹40"
        />

        <InfoBox
          title="Rate"
          value="₹12 / KM"
        />

        <InfoBox
          title="Total"
          value={`₹${fare}`}
        />
      </div>
    </div>
  );
};

const InfoBox = ({
  title,
  value,
}: {
  title: string;
  value: string;
}) => {
  return (
    <div
      style={{
        backgroundColor: "#1e293b",
        borderRadius: "10px",
        padding: "14px",
      }}
    >
      <div
        style={{
          color: "#94a3b8",
          fontSize: "12px",
        }}
      >
        {title}
      </div>

      <strong
        style={{
          display: "block",
          marginTop: "5px",
          fontSize: "18px",
          color: "#f8fafc",
        }}
      >
        {value}
      </strong>
    </div>
  );
};

export const Mod02_StudentWorkspace: React.FC = () => {
  const [distance, setDistance] = useState(0);
  const [vehicle, setVehicle] = useState("🛺 Campus Auto");
  const [fare, setFare] = useState(0);

  const calculateFare = () => {
    const calculatedFare = 40 + distance * 12;
    setFare(calculatedFare);
  };

  const addDistance = (km: number) => {
    setDistance((prev) => prev + km);
    setFare(0);
  };

  const resetRide = () => {
    setDistance(0);
    setFare(0);
    setVehicle("🛺 Campus Auto");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #e0f2fe, #f8fafc 50%, #dcfce7)",
        padding: "30px 20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "950px",
          margin: "0 auto",
        }}
      >

        {/* HEADER */}

        <div
          style={{
            background:
              "linear-gradient(135deg, #0f172a, #1e3a8a)",
            color: "white",
            borderRadius: "20px",
            padding: "30px",
            marginBottom: "20px",
          }}
        >
          <div style={{ fontSize: "40px" }}>
            🚌
          </div>

          <h1
            style={{
              margin: "8px 0",
              fontSize: "32px",
            }}
          >
            Campus Ride Planner
          </h1>

          <p
            style={{
              color: "#cbd5e1",
              marginBottom: 0,
            }}
          >
            Calculate your college travel fare
            instantly.
          </p>
        </div>

        {/* VEHICLE SELECTOR */}

        <div
          style={{
            backgroundColor: "white",
            borderRadius: "15px",
            padding: "22px",
            border: "1px solid #cbd5e1",
          }}
        >
          <h2
            style={{
              marginTop: 0,
              color: "#1e293b",
            }}
          >
            🚘 Choose Your Ride
          </h2>

          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            <ActionButton
              onClick={() =>
                setVehicle("🚌 College Bus")
              }
              color="#2563eb"
            >
              🚌 College Bus
            </ActionButton>

            <ActionButton
              onClick={() =>
                setVehicle("🛺 Campus Auto")
              }
              color="#f97316"
            >
              🛺 Campus Auto
            </ActionButton>

            <ActionButton
              onClick={() =>
                setVehicle("🚕 City Cab")
              }
              color="#7c3aed"
            >
              🚕 City Cab
            </ActionButton>
          </div>
        </div>

        {/* DISTANCE */}

        <div
          style={{
            backgroundColor: "white",
            borderRadius: "15px",
            padding: "22px",
            marginTop: "18px",
            border: "1px solid #cbd5e1",
          }}
        >
          <h2
            style={{
              marginTop: 0,
              color: "#1e293b",
            }}
          >
            📍 Travel Distance
          </h2>

          <div
            style={{
              backgroundColor: "#f1f5f9",
              borderRadius: "12px",
              padding: "20px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "46px",
                fontWeight: "bold",
                color: "#2563eb",
              }}
            >
              {distance}
            </div>

            <div
              style={{
                color: "#64748b",
                marginBottom: "18px",
              }}
            >
              Kilometres
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              <ActionButton
                onClick={() => addDistance(1)}
                color="#16a34a"
              >
                +1 KM
              </ActionButton>

              <ActionButton
                onClick={() => addDistance(5)}
                color="#0891b2"
              >
                +5 KM
              </ActionButton>

              <ActionButton
                onClick={() => addDistance(10)}
                color="#9333ea"
              >
                +10 KM
              </ActionButton>

              <ActionButton
                onClick={() => setDistance(0)}
                color="#64748b"
              >
                Clear Distance
              </ActionButton>
            </div>
          </div>
        </div>

        {/* FARE CALCULATION */}

        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginTop: "18px",
          }}
        >
          <ActionButton
            onClick={calculateFare}
            color="#16a34a"
          >
            💰 Calculate Fare
          </ActionButton>

          <ActionButton
            onClick={resetRide}
            color="#dc2626"
          >
            🔄 Reset Ride
          </ActionButton>
        </div>

        {/* SUMMARY */}

        <RideSummary
          distance={distance}
          fare={fare}
          vehicle={vehicle}
        />

        {/* FORMULA */}

        <div
          style={{
            backgroundColor: "#eff6ff",
            border: "1px solid #93c5fd",
            borderRadius: "14px",
            padding: "20px",
            marginTop: "20px",
          }}
        >
          <h2
            style={{
              color: "#1d4ed8",
              marginTop: 0,
            }}
          >
            🧮 Fare Formula
          </h2>

          <div
            style={{
              backgroundColor: "white",
              padding: "15px",
              borderRadius: "8px",
              fontSize: "18px",
              fontWeight: "bold",
              textAlign: "center",
            }}
          >
            Total Fare = ₹40 + (Distance × ₹12)
          </div>

          <p
            style={{
              color: "#475569",
              marginBottom: 0,
            }}
          >
            Example: For 10 KM → ₹40 + (10 ×
            ₹12) = ₹160
          </p>
        </div>

        {/* REACT CONCEPTS */}

        <div
          style={{
            backgroundColor: "white",
            borderRadius: "15px",
            padding: "22px",
            marginTop: "20px",
            border: "1px solid #cbd5e1",
          }}
        >
          <h2
            style={{
              marginTop: 0,
              color: "#1e293b",
            }}
          >
            🧠 React Concepts Used
          </h2>

          <ul
            style={{
              lineHeight: "2",
              color: "#475569",
            }}
          >
            <li>
              <b>Props:</b> Buttons receive
              color and onClick.
            </li>

            <li>
              <b>Children:</b> Button text is
              passed through {"{children}"}.
            </li>

            <li>
              <b>Callback:</b> Child buttons
              trigger functions from the parent.
            </li>

            <li>
              <b>useState:</b> Stores distance,
              vehicle and fare.
            </li>

            <li>
              <b>Reusable Component:</b> One
              ActionButton is reused multiple
              times.
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
};