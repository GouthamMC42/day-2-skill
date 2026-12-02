import React, { useState } from "react";

type Scale = "C" | "F";

type TemperatureCardProps = {
  scale: Scale;
  value: string;
  onChange: (value: string) => void;
};

const TemperatureCard: React.FC<TemperatureCardProps> = ({
  scale,
  value,
  onChange,
}) => {
  const isCelsius = scale === "C";

  return (
    <div
      style={{
        flex: 1,
        minWidth: "280px",
        background: isCelsius
          ? "linear-gradient(145deg, #0ea5e9, #2563eb)"
          : "linear-gradient(145deg, #f97316, #dc2626)",
        color: "white",
        borderRadius: "24px",
        padding: "25px",
        boxShadow: "0 15px 30px rgba(15,23,42,0.18)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "12px",
              fontWeight: "bold",
              letterSpacing: "1px",
              opacity: 0.8,
            }}
          >
            {isCelsius ? "METRIC MODE" : "IMPERIAL MODE"}
          </div>

          <h2 style={{ margin: "6px 0" }}>
            {isCelsius ? "Celsius" : "Fahrenheit"}
          </h2>
        </div>

        <div style={{ fontSize: "38px" }}>
          {isCelsius ? "❄️" : "☀️"}
        </div>
      </div>

      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter temperature"
        style={{
          width: "100%",
          boxSizing: "border-box",
          marginTop: "20px",
          padding: "16px",
          border: "none",
          borderRadius: "14px",
          fontSize: "22px",
          fontWeight: "bold",
          outline: "none",
          color: "#0f172a",
        }}
      />

      <div
        style={{
          marginTop: "15px",
          fontSize: "14px",
          opacity: 0.9,
        }}
      >
        {isCelsius
          ? "🌡️ Enter temperature in Celsius"
          : "🌡️ Enter temperature in Fahrenheit"}
      </div>
    </div>
  );
};

const StatusCard = ({
  temperature,
}: {
  temperature: number | null;
}) => {
  let status = "Waiting for data...";
  let emoji = "🌤️";
  let message = "Enter a temperature to analyze the climate.";

  if (temperature !== null) {
    if (temperature < 0) {
      status = "FREEZING ZONE";
      emoji = "🥶";
      message = "Extremely cold conditions detected.";
    } else if (temperature < 15) {
      status = "COLD WEATHER";
      emoji = "🧥";
      message = "Grab a jacket before heading outside.";
    } else if (temperature < 25) {
      status = "COMFORTABLE";
      emoji = "🌤️";
      message = "Perfect temperature for a campus walk.";
    } else if (temperature < 35) {
      status = "WARM WEATHER";
      emoji = "☀️";
      message = "Stay hydrated and enjoy the sunshine.";
    } else {
      status = "HEAT ALERT";
      emoji = "🔥";
      message = "High temperature detected. Stay cool!";
    }
  }

  return (
    <div
      style={{
        background: "white",
        borderRadius: "22px",
        padding: "25px",
        marginTop: "20px",
        textAlign: "center",
        border: "1px solid #e2e8f0",
        boxShadow: "0 8px 25px rgba(15,23,42,0.07)",
      }}
    >
      <div style={{ fontSize: "55px" }}>
        {emoji}
      </div>

      <div
        style={{
          color: "#64748b",
          fontSize: "12px",
          fontWeight: "bold",
          letterSpacing: "1px",
        }}
      >
        CLIMATE ANALYSIS
      </div>

      <h2
        style={{
          margin: "8px 0",
          color: "#1e293b",
        }}
      >
        {status}
      </h2>

      <p
        style={{
          margin: 0,
          color: "#64748b",
        }}
      >
        {message}
      </p>
    </div>
  );
};

export const Mod09_StudentWorkspace: React.FC = () => {
  // Parent owns the single source of truth
  const [temperature, setTemperature] = useState("");
  const [scale, setScale] = useState<Scale>("C");

  const convert = (
    value: string,
    from: Scale,
    to: Scale
  ): string => {
    if (value === "") return "";

    const number = Number(value);

    if (from === to) {
      return value;
    }

    if (from === "C" && to === "F") {
      return ((number * 9) / 5 + 32).toFixed(1);
    }

    return (((number - 32) * 5) / 9).toFixed(1);
  };

  const celsius =
    scale === "C"
      ? temperature
      : convert(temperature, "F", "C");

  const fahrenheit =
    scale === "F"
      ? temperature
      : convert(temperature, "C", "F");

  const numericCelsius =
    celsius === "" ? null : Number(celsius);

  const handleCelsiusChange = (value: string) => {
    setTemperature(value);
    setScale("C");
  };

  const handleFahrenheitChange = (value: string) => {
    setTemperature(value);
    setScale("F");
  };

  const reset = () => {
    setTemperature("");
    setScale("C");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top left, #dbeafe, transparent 35%), linear-gradient(135deg, #f8fafc, #eef2ff)",
        padding: "30px 20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "auto",
        }}
      >

        {/* HERO */}

        <div
          style={{
            background:
              "linear-gradient(135deg, #0f172a, #312e81 55%, #0369a1)",
            color: "white",
            borderRadius: "28px",
            padding: "35px",
            position: "relative",
            overflow: "hidden",
            boxShadow:
              "0 20px 45px rgba(30,41,59,0.25)",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: "35px",
              top: "25px",
              fontSize: "90px",
              opacity: 0.15,
            }}
          >
            🌎
          </div>

          <div
            style={{
              color: "#67e8f9",
              fontSize: "12px",
              fontWeight: "bold",
              letterSpacing: "2px",
            }}
          >
            CAMPUS WEATHER LAB
          </div>

          <h1
            style={{
              fontSize: "34px",
              margin: "10px 0",
            }}
          >
            Weather Command Center
          </h1>

          <p
            style={{
              color: "#cbd5e1",
              marginBottom: 0,
              fontSize: "16px",
            }}
          >
            One temperature source. Two synchronized
            weather systems.
          </p>
        </div>

        {/* PARENT EXPLANATION */}

        <div
          style={{
            background: "#ecfdf5",
            border: "2px solid #86efac",
            borderRadius: "18px",
            padding: "20px",
            marginTop: "20px",
          }}
        >
          <div
            style={{
              fontWeight: "bold",
              color: "#166534",
              fontSize: "16px",
            }}
          >
            🔗 Parent Controller
          </div>

          <p
            style={{
              color: "#166534",
              marginBottom: 0,
              lineHeight: 1.6,
            }}
          >
            The parent component stores the temperature.
            Celsius and Fahrenheit are sibling components
            that stay synchronized through props and
            callback functions.
          </p>
        </div>

        {/* TEMPERATURE CARDS */}

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            marginTop: "20px",
          }}
        >
          <TemperatureCard
            scale="C"
            value={celsius}
            onChange={handleCelsiusChange}
          />

          <TemperatureCard
            scale="F"
            value={fahrenheit}
            onChange={handleFahrenheitChange}
          />
        </div>

        {/* CENTER SYNC */}

        <div
          style={{
            textAlign: "center",
            margin: "18px 0",
          }}
        >
          <span
            style={{
              display: "inline-block",
              background: "#ffffff",
              border: "2px solid #cbd5e1",
              borderRadius: "50px",
              padding: "10px 20px",
              fontWeight: "bold",
              color: "#475569",
            }}
          >
            🔄 LIVE SYNC ENABLED
          </span>
        </div>

        {/* STATUS */}

        <StatusCard temperature={numericCelsius} />

        {/* TEMPERATURE METER */}

        <div
          style={{
            background: "white",
            borderRadius: "22px",
            padding: "25px",
            marginTop: "20px",
            border: "1px solid #e2e8f0",
          }}
        >
          <h2
            style={{
              marginTop: 0,
              color: "#1e293b",
            }}
          >
            🌡️ Campus Temperature Meter
          </h2>

          <div
            style={{
              height: "18px",
              borderRadius: "20px",
              background:
                "linear-gradient(90deg, #2563eb, #22d3ee, #22c55e, #facc15, #f97316, #dc2626)",
              position: "relative",
            }}
          >
            {numericCelsius !== null && (
              <div
                style={{
                  position: "absolute",
                  left: `${Math.min(
                    100,
                    Math.max(
                      0,
                      ((numericCelsius + 10) / 60) *
                        100
                    )
                  )}%`,
                  top: "-7px",
                  width: "30px",
                  height: "30px",
                  borderRadius: "50%",
                  background: "#0f172a",
                  border: "4px solid white",
                  boxShadow:
                    "0 3px 10px rgba(0,0,0,0.3)",
                  transform: "translateX(-50%)",
                }}
              />
            )}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "10px",
              color: "#64748b",
              fontSize: "12px",
            }}
          >
            <span>🥶 -10°C</span>
            <span>🌤️ 20°C</span>
            <span>🔥 50°C</span>
          </div>
        </div>

        {/* QUICK WEATHER BUTTONS */}

        <div
          style={{
            background: "#ffffff",
            borderRadius: "22px",
            padding: "25px",
            marginTop: "20px",
            border: "1px solid #e2e8f0",
          }}
        >
          <h2
            style={{
              marginTop: 0,
              color: "#1e293b",
            }}
          >
            ⚡ Quick Weather Presets
          </h2>

          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={() => {
                setTemperature("10");
                setScale("C");
              }}
              style={buttonStyle("#2563eb")}
            >
              🧥 Cold · 10°C
            </button>

            <button
              onClick={() => {
                setTemperature("24");
                setScale("C");
              }}
              style={buttonStyle("#16a34a")}
            >
              🌤️ Pleasant · 24°C
            </button>

            <button
              onClick={() => {
                setTemperature("32");
                setScale("C");
              }}
              style={buttonStyle("#f97316")}
            >
              ☀️ Hot · 32°C
            </button>

            <button
              onClick={() => {
                setTemperature("40");
                setScale("C");
              }}
              style={buttonStyle("#dc2626")}
            >
              🔥 Heat · 40°C
            </button>
          </div>
        </div>

        {/* RESET */}

        <div
          style={{
            textAlign: "center",
            marginTop: "20px",
          }}
        >
          <button
            onClick={reset}
            style={{
              background: "#0f172a",
              color: "white",
              border: "none",
              borderRadius: "12px",
              padding: "13px 25px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            🔄 Reset Weather Lab
          </button>
        </div>

        {/* CONCEPTS */}

        <div
          style={{
            background: "#ffffff",
            borderRadius: "22px",
            padding: "25px",
            marginTop: "20px",
            border: "1px solid #e2e8f0",
          }}
        >
          <h2
            style={{
              marginTop: 0,
              color: "#1e293b",
            }}
          >
            🧠 React Architecture
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(210px, 1fr))",
              gap: "12px",
            }}
          >
            <Concept
              icon="⬆️"
              title="Lifting State Up"
              text="Temperature state lives in the parent."
            />

            <Concept
              icon="📦"
              title="Props Down"
              text="Parent sends values to both sibling cards."
            />

            <Concept
              icon="🔄"
              title="Callbacks Up"
              text="Child inputs send changes back to the parent."
            />

            <Concept
              icon="🎯"
              title="Single Source"
              text="One state keeps Celsius and Fahrenheit synchronized."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const buttonStyle = (background: string) => ({
  background,
  color: "white",
  border: "none",
  borderRadius: "12px",
  padding: "12px 16px",
  fontWeight: "bold",
  cursor: "pointer",
});

const Concept = ({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) => {
  return (
    <div
      style={{
        background: "#f8fafc",
        borderRadius: "15px",
        padding: "16px",
        border: "1px solid #e2e8f0",
      }}
    >
      <div style={{ fontSize: "24px" }}>
        {icon}
      </div>

      <div
        style={{
          fontWeight: "bold",
          color: "#312e81",
          marginTop: "6px",
        }}
      >
        {title}
      </div>

      <div
        style={{
          color: "#64748b",
          fontSize: "13px",
          lineHeight: 1.5,
          marginTop: "5px",
        }}
      >
        {text}
      </div>
    </div>
  );
};