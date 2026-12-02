import React, { useState } from "react";

type Post = {
  id: number;
  caption: string;
  likes: number;
  comments: number;
  image: string;
  liked: boolean;
};

const initialPosts: Post[] = [
  {
    id: 1,
    caption: "Sunset vibes 🌅",
    likes: 1240,
    comments: 86,
    image: "🌅",
    liked: false,
  },
  {
    id: 2,
    caption: "College life hits different 🎓",
    likes: 980,
    comments: 54,
    image: "🎓",
    liked: false,
  },
  {
    id: 3,
    caption: "Building something amazing 💻",
    likes: 760,
    comments: 42,
    image: "💻",
    liked: false,
  },
];

export const Mod03_StudentWorkspace: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [followers, setFollowers] = useState(1250);
  const [activity, setActivity] = useState(
    "Welcome to your Instagram Creator Dashboard!"
  );

  // LIKE / UNLIKE POST
  const toggleLike = (id: number) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked
                ? post.likes - 1
                : post.likes + 1,
            }
          : post
      )
    );

    setActivity("❤️ Post like status updated");
  };

  // ADD NEW POST
  const addPost = () => {
    const newPost: Post = {
      id: Date.now(),
      caption: "New memories with my squad 🚀",
      likes: 0,
      comments: 0,
      image: "📸",
      liked: false,
    };

    setPosts((prev) => [...prev, newPost]);

    setActivity("📸 New Instagram post published!");
  };

  // DELETE POST
  const deletePost = (id: number) => {
    setPosts((prev) =>
      prev.filter((post) => post.id !== id)
    );

    setActivity("🗑️ Post removed from your profile");
  };

  // +3 FUNCTIONAL UPDATE
  const addFollowers = () => {
    setFollowers((prev) => prev + 3);
    setFollowers((prev) => prev + 3);
    setFollowers((prev) => prev + 3);

    setActivity("🚀 Growth boost activated! +9 followers");
  };

  // RESET
  const resetProfile = () => {
    setPosts(initialPosts);
    setFollowers(1250);
    setActivity("🔄 Instagram profile restored to default");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #fdf2f8, #eef2ff)",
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

        {/* INSTAGRAM PROFILE HEADER */}

        <div
          style={{
            background:
              "linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)",
            borderRadius: "20px",
            padding: "30px",
            color: "white",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "25px",
              flexWrap: "wrap",
            }}
          >

            {/* PROFILE IMAGE */}

            <div
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                backgroundColor: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "48px",
                border: "5px solid #fbcfe8",
              }}
            >
              👨‍💻
            </div>

            {/* PROFILE INFO */}

            <div style={{ flex: 1 }}>
              <h1
                style={{
                  margin: 0,
                  fontSize: "28px",
                }}
              >
                @gowtham77718
              </h1>

              <p
                style={{
                  margin: "8px 0",
                  color: "#fce7f3",
                }}
              >
                Student • Developer • Creator 🚀
              </p>

              <p style={{ margin: 0 }}>
                Creating memories, coding projects
                and sharing the journey.
              </p>
            </div>
          </div>

          {/* PROFILE STATS */}

          <div
            style={{
              display: "flex",
              gap: "40px",
              marginTop: "25px",
              flexWrap: "wrap",
            }}
          >
            <Stat
              value={posts.length.toString()}
              label="Posts"
            />

            <Stat
              value={followers.toString()}
              label="Followers"
            />

            <Stat
              value="486"
              label="Following"
            />
          </div>
        </div>

        {/* CONTROL PANEL */}

        <div
          style={{
            backgroundColor: "white",
            padding: "18px",
            borderRadius: "14px",
            border: "1px solid #e2e8f0",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={addPost}
              style={{
                backgroundColor: "#2563eb",
                color: "white",
                border: "none",
                padding: "11px 18px",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              ➕ Add Post
            </button>

            <button
              onClick={addFollowers}
              style={{
                backgroundColor: "#16a34a",
                color: "white",
                border: "none",
                padding: "11px 18px",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              🚀 +3 Followers × 3
            </button>

            <button
              onClick={resetProfile}
              style={{
                backgroundColor: "#e2e8f0",
                color: "#334155",
                border: "none",
                padding: "11px 18px",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              🔄 Reset
            </button>
          </div>
        </div>

        {/* ACTIVITY LOG */}

        <div
          style={{
            backgroundColor: "#111827",
            color: "#4ade80",
            padding: "15px",
            borderRadius: "9px",
            marginBottom: "20px",
            fontFamily: "monospace",
          }}
        >
          Activity: {activity}
        </div>

        {/* POSTS */}

        <h2
          style={{
            color: "#1e293b",
            marginBottom: "15px",
          }}
        >
          📸 Recent Posts
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "18px",
          }}
        >
          {posts.map((post) => (
            <div
              key={post.id}
              style={{
                backgroundColor: "white",
                borderRadius: "15px",
                overflow: "hidden",
                border: "1px solid #e2e8f0",
                boxShadow:
                  "0 5px 18px rgba(0,0,0,0.08)",
              }}
            >

              {/* POST IMAGE */}

              <div
                style={{
                  height: "200px",
                  background:
                    "linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "75px",
                }}
              >
                {post.image}
              </div>

              {/* POST CONTENT */}

              <div style={{ padding: "18px" }}>
                <p
                  style={{
                    fontWeight: "bold",
                    color: "#334155",
                    marginTop: 0,
                  }}
                >
                  @gowtham77718
                </p>

                <p style={{ color: "#475569" }}>
                  {post.caption}
                </p>

                {/* POST STATS */}

                <div
                  style={{
                    display: "flex",
                    gap: "18px",
                    color: "#64748b",
                    fontSize: "14px",
                    marginBottom: "15px",
                  }}
                >
                  <span>
                    ❤️ {post.likes}
                  </span>

                  <span>
                    💬 {post.comments}
                  </span>
                </div>

                {/* BUTTONS */}

                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                  }}
                >
                  <button
                    onClick={() =>
                      toggleLike(post.id)
                    }
                    style={{
                      flex: 1,
                      border: "none",
                      padding: "10px",
                      borderRadius: "8px",
                      backgroundColor:
                        post.liked
                          ? "#dc2626"
                          : "#fce7f3",
                      color:
                        post.liked
                          ? "white"
                          : "#be185d",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    {post.liked
                      ? "❤️ Liked"
                      : "🤍 Like"}
                  </button>

                  <button
                    onClick={() =>
                      deletePost(post.id)
                    }
                    style={{
                      border: "none",
                      padding: "10px 15px",
                      borderRadius: "8px",
                      backgroundColor: "#fee2e2",
                      color: "#dc2626",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* REACT CONCEPTS */}

        <div
          style={{
            backgroundColor: "white",
            borderRadius: "15px",
            padding: "22px",
            marginTop: "25px",
            border: "1px solid #e2e8f0",
          }}
        >
          <h2
            style={{
              marginTop: 0,
              color: "#be185d",
            }}
          >
            🧠 React Concepts Used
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
              title="useState()"
              text="Stores posts, followers and activity."
            />

            <Concept
              title="Functional Update"
              text="prev => prev + 3 safely updates the latest followers value."
            />

            <Concept
              title="Array Spread"
              text="[...prev, newPost] adds a new post without mutation."
            />

            <Concept
              title="Object Spread"
              text="{...post, liked: !post.liked} updates a post immutably."
            />

            <Concept
              title="map()"
              text="Updates the selected post while keeping other posts unchanged."
            />

            <Concept
              title="filter()"
              text="Removes a post by creating a new array."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const Stat = ({
  value,
  label,
}: {
  value: string;
  label: string;
}) => {
  return (
    <div>
      <div
        style={{
          fontSize: "23px",
          fontWeight: "bold",
        }}
      >
        {value}
      </div>

      <div
        style={{
          fontSize: "13px",
          color: "#fce7f3",
        }}
      >
        {label}
      </div>
    </div>
  );
};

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
        backgroundColor: "#fdf2f8",
        border: "1px solid #fbcfe8",
        borderRadius: "10px",
        padding: "15px",
      }}
    >
      <strong
        style={{
          color: "#9d174d",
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