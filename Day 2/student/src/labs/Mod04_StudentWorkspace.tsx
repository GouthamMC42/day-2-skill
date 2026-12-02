import React, { useState } from "react";

type Video = {
  id: number;
  title: string;
  channel: string;
  views: string;
  duration: string;
  category: string;
  emoji: string;
  color: string;
};

const initialVideos: Video[] = [
  {
    id: 1,
    title: "React Hooks in 10 Minutes",
    channel: "Code With Arjun",
    views: "24K views",
    duration: "10:42",
    category: "React",
    emoji: "⚛️",
    color: "#2563eb",
  },
  {
    id: 2,
    title: "Build Your First AI App",
    channel: "Tech Campus",
    views: "18K views",
    duration: "14:28",
    category: "AI",
    emoji: "🤖",
    color: "#7c3aed",
  },
  {
    id: 3,
    title: "JavaScript Event Bubbling",
    channel: "Frontend Lab",
    views: "9.8K views",
    duration: "08:15",
    category: "JavaScript",
    emoji: "⚡",
    color: "#ea580c",
  },
  {
    id: 4,
    title: "Create a Portfolio Website",
    channel: "Dev Academy",
    views: "32K views",
    duration: "21:06",
    category: "Web Design",
    emoji: "🎨",
    color: "#059669",
  },
];

export const Mod04_StudentWorkspace: React.FC = () => {
  const [videos, setVideos] =
    useState<Video[]>(initialVideos);

  const [selectedVideo, setSelectedVideo] =
    useState<Video | null>(null);

  const [likedVideos, setLikedVideos] =
    useState<number[]>([]);

  const [savedVideos, setSavedVideos] =
    useState<number[]>([]);

  const [message, setMessage] = useState(
    "Click a video card to start watching..."
  );

  // CARD CLICK
  const openVideo = (video: Video) => {
    setSelectedVideo(video);

    setMessage(
      `▶️ Now watching: ${video.title}`
    );
  };

  // LIKE BUTTON
  const handleLike = (
    e: React.MouseEvent<HTMLButtonElement>,
    id: number
  ) => {
    e.stopPropagation();

    setLikedVideos((previous) => {
      if (previous.includes(id)) {
        return previous.filter(
          (videoId) => videoId !== id
        );
      }

      return [...previous, id];
    });

    setMessage("👍 Like status updated");
  };

  // SAVE BUTTON
  const handleSave = (
    e: React.MouseEvent<HTMLButtonElement>,
    id: number
  ) => {
    e.stopPropagation();

    setSavedVideos((previous) => {
      if (previous.includes(id)) {
        return previous.filter(
          (videoId) => videoId !== id
        );
      }

      return [...previous, id];
    });

    setMessage("🔖 Video saved to Watch Later");
  };

  // DISMISS BUTTON
  const handleDismiss = (
    e: React.MouseEvent<HTMLButtonElement>,
    id: number
  ) => {
    e.stopPropagation();

    setVideos((previous) =>
      previous.filter(
        (video) => video.id !== id
      )
    );

    setLikedVideos((previous) =>
      previous.filter(
        (videoId) => videoId !== id
      )
    );

    setSavedVideos((previous) =>
      previous.filter(
        (videoId) => videoId !== id
      )
    );

    if (selectedVideo?.id === id) {
      setSelectedVideo(null);
    }

    setMessage("🗑️ Video removed from your feed");
  };

  // RESET
  const resetVideos = () => {
    setVideos(initialVideos);
    setLikedVideos([]);
    setSavedVideos([]);
    setSelectedVideo(null);

    setMessage(
      "Click a video card to start watching..."
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #f8fafc, #eef2ff)",
        padding: "30px 20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >

        {/* HEADER */}

        <div
          style={{
            background:
              "linear-gradient(135deg, #111827, #1e1b4b)",
            color: "white",
            padding: "28px",
            borderRadius: "18px",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "15px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "35px",
                  marginBottom: "8px",
                }}
              >
                ▶️
              </div>

              <h1
                style={{
                  margin: 0,
                  fontSize: "30px",
                }}
              >
                Creator Watch Hub
              </h1>

              <p
                style={{
                  color: "#cbd5e1",
                  marginBottom: 0,
                }}
              >
                Discover • Watch • Save • Create
              </p>
            </div>

            <div
              style={{
                backgroundColor: "#dc2626",
                padding: "10px 16px",
                borderRadius: "25px",
                fontWeight: "bold",
              }}
            >
              🔴 LIVE FEED
            </div>
          </div>
        </div>

        {/* SELECTED VIDEO */}

        <div
          style={{
            backgroundColor: "#ffffff",
            border: "2px solid #6366f1",
            borderRadius: "15px",
            padding: "20px",
            marginBottom: "20px",
          }}
        >
          {selectedVideo ? (
            <div
              style={{
                display: "flex",
                gap: "20px",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: "180px",
                  height: "100px",
                  backgroundColor:
                    selectedVideo.color,
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "42px",
                  flexShrink: 0,
                }}
              >
                {selectedVideo.emoji}
              </div>

              <div style={{ flex: 1 }}>
                <small
                  style={{
                    color: "#6366f1",
                    fontWeight: "bold",
                  }}
                >
                  NOW PLAYING
                </small>

                <h2
                  style={{
                    margin: "5px 0",
                    color: "#0f172a",
                  }}
                >
                  {selectedVideo.title}
                </h2>

                <p
                  style={{
                    color: "#64748b",
                    margin: 0,
                  }}
                >
                  {selectedVideo.channel} •{" "}
                  {selectedVideo.duration}
                </p>
              </div>

              <button
                onClick={() => setSelectedVideo(null)}
                style={{
                  border: "none",
                  backgroundColor: "#e2e8f0",
                  padding: "10px 15px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                ✕ Close
              </button>
            </div>
          ) : (
            <div>
              <small
                style={{
                  color: "#6366f1",
                  fontWeight: "bold",
                }}
              >
                VIDEO PLAYER
              </small>

              <h2
                style={{
                  margin: "5px 0",
                  color: "#1e293b",
                }}
              >
                No video selected
              </h2>

              <p
                style={{
                  color: "#64748b",
                  marginBottom: 0,
                }}
              >
                Click any video card below to start
                watching.
              </p>
            </div>
          )}
        </div>

        {/* EVENT LOG */}

        <div
          style={{
            backgroundColor: "#020617",
            color: "#4ade80",
            padding: "14px 18px",
            borderRadius: "9px",
            marginBottom: "20px",
            fontFamily: "monospace",
          }}
        >
          Event Log: {message}
        </div>

        {/* STATS */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(3, 1fr)",
            gap: "12px",
            marginBottom: "20px",
          }}
        >
          <StatCard
            icon="🎬"
            title="Videos"
            value={videos.length.toString()}
          />

          <StatCard
            icon="❤️"
            title="Liked"
            value={likedVideos.length.toString()}
          />

          <StatCard
            icon="🔖"
            title="Watch Later"
            value={savedVideos.length.toString()}
          />
        </div>

        {/* VIDEO LIST */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          <h2
            style={{
              margin: 0,
              color: "#0f172a",
            }}
          >
            🎥 Recommended For You
          </h2>

          <button
            onClick={resetVideos}
            style={{
              border: "1px solid #cbd5e1",
              backgroundColor: "white",
              padding: "9px 14px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            🔄 Reset
          </button>
        </div>

        {videos.map((video) => {
          const liked =
            likedVideos.includes(video.id);

          const saved =
            savedVideos.includes(video.id);

          return (
            <div
              key={video.id}
              onClick={() => openVideo(video)}
              style={{
                backgroundColor: "white",
                border: "1px solid #cbd5e1",
                borderRadius: "15px",
                padding: "16px",
                marginBottom: "12px",
                cursor: "pointer",
                display: "flex",
                gap: "16px",
                alignItems: "center",
                boxShadow:
                  "0 3px 12px rgba(15,23,42,0.06)",
              }}
            >

              {/* THUMBNAIL */}

              <div
                style={{
                  width: "170px",
                  height: "95px",
                  borderRadius: "11px",
                  backgroundColor:
                    video.color,
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "40px",
                  position: "relative",
                  flexShrink: 0,
                }}
              >
                {video.emoji}

                <span
                  style={{
                    position: "absolute",
                    bottom: "7px",
                    right: "7px",
                    backgroundColor:
                      "rgba(0,0,0,0.8)",
                    padding: "4px 7px",
                    borderRadius: "5px",
                    fontSize: "11px",
                    fontWeight: "bold",
                  }}
                >
                  {video.duration}
                </span>
              </div>

              {/* DETAILS */}

              <div style={{ flex: 1 }}>
                <h2
                  style={{
                    margin: "0 0 7px",
                    color: "#0f172a",
                    fontSize: "19px",
                  }}
                >
                  {video.title}
                </h2>

                <p
                  style={{
                    margin: "0 0 5px",
                    color: "#475569",
                    fontWeight: "bold",
                  }}
                >
                  {video.channel}
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      backgroundColor: "#eef2ff",
                      color: "#4338ca",
                      padding: "4px 9px",
                      borderRadius: "15px",
                      fontSize: "11px",
                      fontWeight: "bold",
                    }}
                  >
                    {video.category}
                  </span>

                  <span
                    style={{
                      color: "#64748b",
                      fontSize: "12px",
                    }}
                  >
                    {video.views}
                  </span>
                </div>
              </div>

              {/* CHILD BUTTONS */}

              <div
                style={{
                  display: "flex",
                  gap: "7px",
                  flexDirection: "column",
                }}
              >
                <button
                  onClick={(e) =>
                    handleLike(e, video.id)
                  }
                  style={{
                    border: "none",
                    borderRadius: "7px",
                    padding: "9px 14px",
                    backgroundColor: liked
                      ? "#dc2626"
                      : "#2563eb",
                    color: "white",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  {liked
                    ? "❤️ Liked"
                    : "👍 Like"}
                </button>

                <button
                  onClick={(e) =>
                    handleSave(e, video.id)
                  }
                  style={{
                    border: "none",
                    borderRadius: "7px",
                    padding: "9px 14px",
                    backgroundColor: saved
                      ? "#7c3aed"
                      : "#16a34a",
                    color: "white",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  {saved
                    ? "🔖 Saved"
                    : "📌 Save"}
                </button>

                <button
                  onClick={(e) =>
                    handleDismiss(e, video.id)
                  }
                  style={{
                    border: "none",
                    borderRadius: "7px",
                    padding: "9px 14px",
                    backgroundColor: "#fee2e2",
                    color: "#dc2626",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  🗑️ Dismiss
                </button>
              </div>
            </div>
          );
        })}

        {/* CONCEPT EXPLANATION */}

        <div
          style={{
            marginTop: "25px",
            backgroundColor: "#ffffff",
            border: "1px solid #cbd5e1",
            borderRadius: "15px",
            padding: "22px",
          }}
        >
          <h2
            style={{
              marginTop: 0,
              color: "#4338ca",
            }}
          >
            🧠 How This YouTube App Works
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "12px",
            }}
          >
            <Concept
              title="1. Card Click"
              text="Clicking the video card opens the selected video."
            />

            <Concept
              title="2. Like"
              text="Like changes the video state without opening the video."
            />

            <Concept
              title="3. Save"
              text="Save adds or removes the video from Watch Later."
            />

            <Concept
              title="4. Dismiss"
              text="Dismiss removes the video from the recommendation list."
            />

            <Concept
              title="5. stopPropagation()"
              text="Child buttons stop their click from reaching the parent card."
            />

            <Concept
              title="6. useState()"
              text="React state controls selected video, likes, saves and the list."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* STAT CARD */

const StatCard = ({
  icon,
  title,
  value,
}: {
  icon: string;
  title: string;
  value: string;
}) => {
  return (
    <div
      style={{
        backgroundColor: "white",
        border: "1px solid #cbd5e1",
        borderRadius: "12px",
        padding: "16px",
      }}
    >
      <div
        style={{
          fontSize: "25px",
        }}
      >
        {icon}
      </div>

      <div
        style={{
          color: "#64748b",
          fontSize: "12px",
          marginTop: "5px",
        }}
      >
        {title}
      </div>

      <div
        style={{
          fontSize: "25px",
          fontWeight: "bold",
          color: "#0f172a",
        }}
      >
        {value}
      </div>
    </div>
  );
};

/* CONCEPT CARD */

const Concept = ({
  title,
  text,
}: {
  title: string;
  text: string;
}) => {
  return (
    <div
      style={{
        backgroundColor: "#f8fafc",
        border: "1px solid #e2e8f0",
        borderRadius: "10px",
        padding: "15px",
      }}
    >
      <strong
        style={{
          color: "#312e81",
        }}
      >
        {title}
      </strong>

      <p
        style={{
          color: "#64748b",
          fontSize: "13px",
          lineHeight: "1.5",
          marginBottom: 0,
        }}
      >
        {text}
      </p>
    </div>
  );
};