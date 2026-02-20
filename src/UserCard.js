import React from "react";

// BUG #3: This component expects { user } as a prop (an object)
// but App.js spreads the user object and passes individual props instead.
// So user.name, user.email, user.role will all be undefined.
// FIXED: destructure the individual props directly instead.

const UserCard = ({ name, email, role }) => {
  return (
    <div style={styles.card}>
      <div style={styles.avatar}>{name ? name[0].toUpperCase() : "?"}</div>
      <div style={styles.info}>
        {/* BUG WAS: user.name, user.email, user.role — all undefined */}
        <p style={styles.name}>{name ?? "Unknown"}</p>
        <p style={styles.email}>{email ?? "No email"}</p>
        <span style={styles.badge}>{role ?? "No role"}</span>
      </div>
    </div>
  );
};

UserCard.defaultProps = {
  name: "Unknown User",
  email: "N/A",
  role: "Guest",
};

const styles = {
  card: {
    display: "flex", alignItems: "center", gap: "16px",
    border: "1px solid #ccc", borderRadius: "6px",
    padding: "16px", backgroundColor: "#fff",
  },
  avatar: {
    width: "48px", height: "48px", borderRadius: "50%",
    backgroundColor: "#333", color: "#fff",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "1.3rem", fontWeight: "bold", flexShrink: 0,
  },
  info: { display: "flex", flexDirection: "column", gap: "4px" },
  name: { fontWeight: "bold", fontSize: "1rem", color: "#111", margin: 0 },
  email: { fontSize: "0.85rem", color: "#666", margin: 0 },
  badge: {
    display: "inline-block", fontSize: "0.75rem",
    backgroundColor: "#eee", color: "#444",
    padding: "2px 8px", borderRadius: "999px", marginTop: "2px",
  },
};

export default UserCard;
