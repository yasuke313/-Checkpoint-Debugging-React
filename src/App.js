import React, { Component } from "react";
import Counter from "./Counter";
import UserCard from "./UserCard";
import TaskList from "./TaskList";

const users = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Admin" },
  { id: 2, name: "Bob Smith",    email: "bob@example.com",   role: "Editor" },
  { id: 3, name: "Carol White",  email: "carol@example.com", role: "Viewer" },
];

const initialTasks = [
  { id: 1, text: "Install React Developer Tools", done: true },
  { id: 2, text: "Inspect the component tree",    done: false },
  { id: 3, text: "Fix all identified bugs",       done: false },
];

class App extends Component {
  render() {
    return (
      <div style={styles.page}>
        <header style={styles.header}>
          <h1 style={styles.h1}>React DevTools — Debugging Exercise</h1>
          <p style={styles.subtitle}>Inspect, identify, and fix component issues</p>
        </header>

        <main style={styles.main}>
          {/* ── Section 1: Counters ── */}
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Counters</h2>
            <p style={styles.hint}>
              Bug to find: Counter starts at <code>undefined</code>. Check the prop name mismatch
              between what App passes and what Counter reads.
            </p>
            <div style={styles.row}>
              {/* App passes "startValue" but Counter constructor reads "initialValue" — Bug #1 */}
              <Counter label="Steps Today"   startValue={5}  />
              <Counter label="Water Glasses" startValue={0}  />
              <Counter label="Focus Hours"   startValue={2}  />
            </div>
          </section>

          {/* ── Section 2: User Cards ── */}
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Team Members</h2>
            <p style={styles.hint}>
              Bug to find: UserCard used to receive a nested <code>user</code> object but the
              component expected individual props — all fields showed "Unknown / No email / No role".
            </p>
            <div style={styles.col}>
              {users.map((user) => (
                // Spread operator passes name, email, role as individual props
                <UserCard key={user.id} {...user} />
              ))}
            </div>
          </section>

          {/* ── Section 3: Task List ── */}
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Tasks</h2>
            <p style={styles.hint}>
              Bugs to find: (1) Array mutation instead of new array in <code>addTask</code>. 
              (2) Missing <code>key</code> prop on list items — causes React reconciliation warnings.
            </p>
            <TaskList initialTasks={initialTasks} />
          </section>
        </main>
      </div>
    );
  }
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f4f4f4",
    fontFamily: "Georgia, serif",
    paddingBottom: "60px",
  },
  header: {
    backgroundColor: "#1a1a1a",
    color: "#fff",
    padding: "32px 40px",
    marginBottom: "40px",
  },
  h1: { fontSize: "1.6rem", fontWeight: "normal", margin: 0 },
  subtitle: { color: "#aaa", marginTop: "6px", fontSize: "0.9rem" },
  main: { maxWidth: "860px", margin: "0 auto", padding: "0 24px" },
  section: {
    backgroundColor: "#fff",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "28px",
    marginBottom: "32px",
  },
  sectionTitle: { fontSize: "1.1rem", color: "#222", marginBottom: "8px" },
  hint: {
    fontSize: "0.82rem", color: "#777",
    backgroundColor: "#fffbea", border: "1px solid #f0e08a",
    borderRadius: "4px", padding: "8px 12px", marginBottom: "20px",
  },
  row: { display: "flex", gap: "20px", flexWrap: "wrap" },
  col: { display: "flex", flexDirection: "column", gap: "12px" },
};

export default App;
