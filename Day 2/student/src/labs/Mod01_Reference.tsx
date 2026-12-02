import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 01: WHY REACT COMPONENTS?
// Simple Real-Life Example: A Reusable Student Attendance Card
// Write the card design ONCE -> reuse it for any student!
// ============================================================================

import React, { useState } from 'react';

type Movie = {
  id: number;
  name: string;
  price: number;
};

const MOVIES: Movie[] = [
  { id: 1, name: 'KGF Chapter 2', price: 200 },
  { id: 2, name: 'Kantara', price: 180 },
  { id: 3, name: 'Leo', price: 220 },
];

export const Mod01_StudentWorkspace: React.FC = () => {
  const [studentId, setStudentId] = useState('');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [quantity, setQuantity] = useState(0);

  const addMovie = (movie: Movie) => {
    setSelectedMovie(movie);
    setQuantity((prev) => prev + 1);
  };

  const increaseQuantity = () => {
    if (selectedMovie) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(0, prev - 1));
  };

  const totalPrice = selectedMovie ? selectedMovie.price * quantity : 0;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '18px',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      {/* Student ID */}
      <div
        style={{
          backgroundColor: '#eff6ff',
          border: '1px solid #bfdbfe',
          padding: '16px',
          borderRadius: '10px',
        }}
      >
        <h3 style={{ marginTop: 0 }}>🎓 Student Details</h3>

        <input
          type="text"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          placeholder="Enter Student ID"
          style={{
            padding: '10px 12px',
            width: '100%',
            maxWidth: '350px',
            borderRadius: '8px',
            border: '1px solid #94a3b8',
            fontSize: '14px',
          }}
        />
      </div>

      {/* Movie List */}
      <div>
        <h3>🎬 Movie Ticket Booking</h3>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '12px',
          }}
        >
          {MOVIES.map((movie) => (
            <div
              key={movie.id}
              style={{
                border: '2px solid #cbd5e1',
                borderRadius: '10px',
                padding: '16px',
                backgroundColor: '#ffffff',
              }}
            >
              <h4 style={{ marginTop: 0 }}>{movie.name}</h4>

              <p style={{ fontWeight: 700 }}>₹{movie.price} / ticket</p>

              <button
                onClick={() => addMovie(movie)}
                style={{
                  padding: '9px 15px',
                  border: 'none',
                  borderRadius: '8px',
                  backgroundColor: '#2563eb',
                  color: '#ffffff',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                + Add Ticket
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Summary */}
      <div
        style={{
          border: '2px solid #0f172a',
          borderRadius: '12px',
          padding: '18px',
          backgroundColor: '#f8fafc',
        }}
      >
        <h3 style={{ marginTop: 0 }}>🎟️ Booking Summary</h3>

        {!selectedMovie || quantity === 0 ? (
          <p>No movie selected. Click + Add Ticket above.</p>
        ) : (
          <>
            <p>
              <strong>Student ID:</strong>{' '}
              {studentId || 'Not entered'}
            </p>

            <p>
              <strong>Movie:</strong> {selectedMovie.name}
            </p>

            <p>
              <strong>Price per Ticket:</strong> ₹{selectedMovie.price}
            </p>

            {/* Quantity Controls */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginTop: '12px',
              }}
            >
              <strong>Tickets:</strong>

              <button
                onClick={decreaseQuantity}
                style={{
                  width: '35px',
                  height: '35px',
                  border: 'none',
                  borderRadius: '6px',
                  backgroundColor: '#dc2626',
                  color: '#fff',
                  fontSize: '20px',
                  cursor: 'pointer',
                }}
              >
                −
              </button>

              <strong style={{ fontSize: '18px' }}>
                {quantity}
              </strong>

              <button
                onClick={increaseQuantity}
                style={{
                  width: '35px',
                  height: '35px',
                  border: 'none',
                  borderRadius: '6px',
                  backgroundColor: '#16a34a',
                  color: '#fff',
                  fontSize: '20px',
                  cursor: 'pointer',
                }}
              >
                +
              </button>
            </div>

            <hr />

            <h2 style={{ color: '#15803d' }}>
              Total Price: ₹{totalPrice}
            </h2>
          </>
        )}
      </div>
    </div>
  );
};