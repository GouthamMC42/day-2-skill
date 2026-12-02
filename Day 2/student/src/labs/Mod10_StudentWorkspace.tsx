import React, { useEffect, useState } from "react";

type Expense = {
  id: number;
  title: string;
  amount: number;
  category: string;
  paid: boolean;
};

type Filter = "ALL" | "PENDING" | "PAID";

const STORAGE_KEY = "campus-expense-tracker";

const initialExpenses: Expense[] = [
  {
    id: 1,
    title: "College Canteen",
    amount: 80,
    category: "Food",
    paid: true,
  },
  {
    id: 2,
    title: "Bus Pass",
    amount: 1200,
    category: "Travel",
    paid: false,
  },
];

export const Mod10_StudentWorkspace: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [filter, setFilter] = useState<Filter>("ALL");
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);

  // LOAD DATA FROM LOCAL STORAGE
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
      try {
        setExpenses(JSON.parse(savedData));
      } catch {
        setExpenses(initialExpenses);
      }
    } else {
      setExpenses(initialExpenses);
    }

    setLoaded(true);
  }, []);

  // SAVE DATA TO LOCAL STORAGE
  useEffect(() => {
    if (loaded) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(expenses)
      );
    }
  }, [expenses, loaded]);

  // ADD EXPENSE
  const addExpense = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");

    if (title.trim().length < 3) {
      setError("Expense name must contain at least 3 characters.");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      setError("Amount must be greater than ₹0.");
      return;
    }

    const newExpense: Expense = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      category,
      paid: false,
    };

    setExpenses((previous) => [
      newExpense,
      ...previous,
    ]);

    setTitle("");
    setAmount("");
    setCategory("Food");
  };

  // TOGGLE PAID STATUS
  const togglePaid = (id: number) => {
    setExpenses((previous) =>
      previous.map((expense) =>
        expense.id === id
          ? {
              ...expense,
              paid: !expense.paid,
            }
          : expense
      )
    );
  };

  // DELETE EXPENSE
  const deleteExpense = (
    e: React.MouseEvent<HTMLButtonElement>,
    id: number
  ) => {
    // Prevent card click event
    e.stopPropagation();

    setExpenses((previous) =>
      previous.filter(
        (expense) => expense.id !== id
      )
    );
  };

  // FILTER
  const filteredExpenses = expenses.filter(
    (expense) => {
      if (filter === "PAID") {
        return expense.paid;
      }

      if (filter === "PENDING") {
        return !expense.paid;
      }

      return true;
    }
  );

  // TOTAL
  const totalSpent = expenses.reduce(
    (sum, expense) =>
      sum + expense.amount,
    0
  );

  const paidAmount = expenses
    .filter((expense) => expense.paid)
    .reduce(
      (sum, expense) =>
        sum + expense.amount,
      0
    );

  const pendingAmount = totalSpent - paidAmount;

  const paidCount = expenses.filter(
    (expense) => expense.paid
  ).length;

  const progress =
    expenses.length === 0
      ? 0
      : Math.round(
          (paidCount / expenses.length) * 100
        );

  // RESET
  const resetTracker = () => {
    setExpenses(initialExpenses);
    setFilter("ALL");
    setError("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f172a, #172554, #312e81)",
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
            color: "white",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "7px 12px",
              backgroundColor: "#312e81",
              border: "1px solid #6366f1",
              borderRadius: "20px",
              fontSize: "12px",
              fontWeight: "bold",
            }}
          >
            💰 DAY 2 • FINAL CAPSTONE
          </div>

          <h1
            style={{
              fontSize: "34px",
              margin: "14px 0 5px",
            }}
          >
            Campus Expense Command Center
          </h1>

          <p
            style={{
              color: "#cbd5e1",
              margin: 0,
            }}
          >
            Track, filter and manage your college expenses.
          </p>
        </div>

        {/* SUMMARY */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "12px",
            marginBottom: "20px",
          }}
        >
          <SummaryCard
            title="Total Expenses"
            value={`₹${totalSpent}`}
            icon="💳"
          />

          <SummaryCard
            title="Paid"
            value={`₹${paidAmount}`}
            icon="✅"
          />

          <SummaryCard
            title="Pending"
            value={`₹${pendingAmount}`}
            icon="⏳"
          />
        </div>

        {/* MAIN CARD */}
        <div
          style={{
            backgroundColor: "#f8fafc",
            borderRadius: "18px",
            padding: "25px",
          }}
        >
          {/* FORM */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "14px",
              padding: "22px",
              border: "1px solid #e2e8f0",
            }}
          >
            <h2
              style={{
                marginTop: 0,
                color: "#1e293b",
              }}
            >
              ➕ Add New Expense
            </h2>

            <form onSubmit={addExpense}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "2fr 1fr 1fr",
                  gap: "12px",
                }}
              >
                <input
                  type="text"
                  value={title}
                  onChange={(e) =>
                    setTitle(e.target.value)
                  }
                  placeholder="Expense name"
                  style={inputStyle}
                />

                <input
                  type="number"
                  value={amount}
                  onChange={(e) =>
                    setAmount(e.target.value)
                  }
                  placeholder="Amount ₹"
                  min="1"
                  style={inputStyle}
                />

                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value)
                  }
                  style={inputStyle}
                >
                  <option>Food</option>
                  <option>Travel</option>
                  <option>Education</option>
                  <option>Shopping</option>
                  <option>Entertainment</option>
                  <option>Other</option>
                </select>
              </div>

              {error && (
                <div
                  style={{
                    marginTop: "12px",
                    padding: "10px 14px",
                    backgroundColor: "#fef2f2",
                    border:
                      "1px solid #fecaca",
                    borderRadius: "8px",
                    color: "#dc2626",
                    fontWeight: "bold",
                    fontSize: "13px",
                  }}
                >
                  ❌ {error}
                </div>
              )}

              <button
                type="submit"
                style={{
                  marginTop: "14px",
                  width: "100%",
                  padding: "13px",
                  border: "none",
                  borderRadius: "8px",
                  background:
                    "linear-gradient(135deg, #4f46e5, #7c3aed)",
                  color: "white",
                  fontWeight: "bold",
                  fontSize: "15px",
                  cursor: "pointer",
                }}
              >
                + Add Expense
              </button>
            </form>
          </div>

          {/* PROGRESS */}
          <div
            style={{
              marginTop: "18px",
              background:
                "linear-gradient(135deg, #111827, #1e293b)",
              color: "white",
              borderRadius: "14px",
              padding: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "8px",
              }}
            >
              <span>
                💰 Payment Progress
              </span>

              <strong
                style={{
                  color: "#4ade80",
                }}
              >
                {progress}%
              </strong>
            </div>

            <div
              style={{
                height: "14px",
                backgroundColor: "#334155",
                borderRadius: "20px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: "100%",
                  background:
                    "linear-gradient(90deg, #22c55e, #14b8a6)",
                  transition:
                    "width 0.4s ease",
                }}
              />
            </div>
          </div>

          {/* FILTER TABS */}
          <div
            style={{
              display: "flex",
              gap: "8px",
              marginTop: "20px",
              flexWrap: "wrap",
            }}
          >
            <FilterButton
              active={filter === "ALL"}
              onClick={() =>
                setFilter("ALL")
              }
            >
              ALL
            </FilterButton>

            <FilterButton
              active={filter === "PENDING"}
              onClick={() =>
                setFilter("PENDING")
              }
            >
              ⏳ PENDING
            </FilterButton>

            <FilterButton
              active={filter === "PAID"}
              onClick={() =>
                setFilter("PAID")
              }
            >
              ✅ PAID
            </FilterButton>
          </div>

          {/* EXPENSE LIST */}
          <div style={{ marginTop: "15px" }}>
            {filteredExpenses.length === 0 ? (
              <div
                style={{
                  padding: "35px",
                  textAlign: "center",
                  backgroundColor: "white",
                  borderRadius: "12px",
                  color: "#64748b",
                }}
              >
                <div
                  style={{
                    fontSize: "40px",
                  }}
                >
                  🧾
                </div>

                <h3>
                  No expenses found
                </h3>

                <p>
                  Try another filter or add a
                  new expense.
                </p>
              </div>
            ) : (
              filteredExpenses.map(
                (expense) => (
                  <div
                    key={expense.id}
                    onClick={() =>
                      togglePaid(expense.id)
                    }
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "15px",
                      padding: "17px",
                      marginBottom: "10px",
                      backgroundColor:
                        "white",
                      borderRadius: "12px",
                      border: expense.paid
                        ? "2px solid #86efac"
                        : "1px solid #cbd5e1",
                      cursor: "pointer",
                    }}
                  >
                    {/* ICON */}
                    <div
                      style={{
                        width: "45px",
                        height: "45px",
                        borderRadius: "12px",
                        backgroundColor:
                          expense.paid
                            ? "#dcfce7"
                            : "#eef2ff",
                        display: "flex",
                        alignItems:
                          "center",
                        justifyContent:
                          "center",
                        fontSize: "22px",
                      }}
                    >
                      {getCategoryIcon(
                        expense.category
                      )}
                    </div>

                    {/* DETAILS */}
                    <div
                      style={{
                        flex: 1,
                      }}
                    >
                      <h3
                        style={{
                          margin: 0,
                          color: "#1e293b",
                          textDecoration:
                            expense.paid
                              ? "line-through"
                              : "none",
                        }}
                      >
                        {expense.title}
                      </h3>

                      <div
                        style={{
                          marginTop:
                            "5px",
                          display: "flex",
                          gap: "8px",
                        }}
                      >
                        <span
                          style={{
                            backgroundColor:
                              "#e0e7ff",
                            color:
                              "#3730a3",
                            padding:
                              "4px 8px",
                            borderRadius:
                              "12px",
                            fontSize:
                              "11px",
                            fontWeight:
                              "bold",
                          }}
                        >
                          {
                            expense.category
                          }
                        </span>

                        <span
                          style={{
                            color:
                              expense.paid
                                ? "#16a34a"
                                : "#ea580c",
                            fontSize:
                              "12px",
                            fontWeight:
                              "bold",
                          }}
                        >
                          {expense.paid
                            ? "PAID"
                            : "PENDING"}
                        </span>
                      </div>
                    </div>

                    {/* AMOUNT */}
                    <strong
                      style={{
                        fontSize:
                          "18px",
                        color:
                          expense.paid
                            ? "#16a34a"
                            : "#0f172a",
                      }}
                    >
                      ₹{expense.amount}
                    </strong>

                    {/* DELETE */}
                    <button
                      onClick={(e) =>
                        deleteExpense(
                          e,
                          expense.id
                        )
                      }
                      style={{
                        border: "none",
                        backgroundColor:
                          "#fee2e2",
                        color:
                          "#dc2626",
                        borderRadius:
                          "7px",
                        padding:
                          "9px 12px",
                        cursor:
                          "pointer",
                        fontWeight:
                          "bold",
                      }}
                    >
                      🗑️
                    </button>
                  </div>
                )
              )
            )}
          </div>

          {/* FOOTER CONTROLS */}
          <div
            style={{
              marginTop: "20px",
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                color: "#64748b",
                fontSize: "13px",
              }}
            >
              💾 Auto-saved to LocalStorage
            </div>

            <button
              onClick={resetTracker}
              style={{
                padding:
                  "10px 15px",
                border: "none",
                borderRadius: "8px",
                backgroundColor:
                  "#e2e8f0",
                color: "#334155",
                fontWeight:
                  "bold",
                cursor:
                  "pointer",
              }}
            >
              🔄 Reset Demo Data
            </button>
          </div>

          {/* CONCEPTS */}
          <div
            style={{
              marginTop: "25px",
              padding: "20px",
              backgroundColor:
                "#eff6ff",
              border:
                "1px solid #bfdbfe",
              borderRadius: "12px",
            }}
          >
            <h3
              style={{
                marginTop: 0,
                color: "#1e40af",
              }}
            >
              🧠 Day 2 Concepts Combined
            </h3>

            <ul
              style={{
                lineHeight: "1.8",
                color: "#334155",
              }}
            >
              <li>
                <b>Form Validation</b> –
                validates expense name
                and amount.
              </li>

              <li>
                <b>Filter Tabs</b> –
                switches between All,
                Pending and Paid.
              </li>

              <li>
                <b>stopPropagation()</b> –
                prevents Delete from
                triggering the card
                click.
              </li>

              <li>
                <b>useEffect()</b> –
                loads and saves expense
                data.
              </li>

              <li>
                <b>localStorage</b> –
                keeps expenses after
                refreshing the page.
              </li>

              <li>
                <b>Conditional Rendering</b> –
                displays empty states
                and payment status.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

/* SUMMARY CARD */

const SummaryCard = ({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: string;
}) => {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        borderRadius: "14px",
        padding: "18px",
        border:
          "1px solid #334155",
      }}
    >
      <div
        style={{
          fontSize: "25px",
        }}
      >
        {icon}
      </div>

      <p
        style={{
          color: "#94a3b8",
          margin:
            "8px 0 3px",
          fontSize: "13px",
        }}
      >
        {title}
      </p>

      <h2
        style={{
          color: "#0f172a",
          margin: 0,
        }}
      >
        {value}
      </h2>
    </div>
  );
};

/* FILTER BUTTON */

const FilterButton = ({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "10px 18px",
        border: active
          ? "2px solid #2563eb"
          : "1px solid #cbd5e1",
        borderRadius: "20px",
        backgroundColor: active
          ? "#2563eb"
          : "#ffffff",
        color: active
          ? "#ffffff"
          : "#334155",
        fontWeight: "bold",
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
};

/* CATEGORY ICON */

const getCategoryIcon = (
  category: string
) => {
  switch (category) {
    case "Food":
      return "🍔";

    case "Travel":
      return "🚌";

    case "Education":
      return "📚";

    case "Shopping":
      return "🛍️";

    case "Entertainment":
      return "🎬";

    default:
      return "💳";
  }
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "12px",
  border: "1px solid #cbd5e1",
  borderRadius: "8px",
  fontSize: "14px",
  outline: "none",
};