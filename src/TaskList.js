import React, { Component } from "react";

class TaskList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      tasks: props.initialTasks || [],
      newTask: "",
    };
  }

  handleInput = (e) => {
    this.setState({ newTask: e.target.value });
  };

  addTask = () => {
    const trimmed = this.state.newTask.trim();
    if (!trimmed) return;

    // BUG #4 WAS HERE: using spread on state directly mutates the array reference
    // const tasks = this.state.tasks;
    // tasks.push({ id: Date.now(), text: trimmed, done: false }); ← MUTATION BUG
    // this.setState({ tasks });  ← won't reliably re-render

    // FIXED: always create a new array
    this.setState((prev) => ({
      tasks: [...prev.tasks, { id: Date.now(), text: trimmed, done: false }],
      newTask: "",
    }));
  };

  toggleTask = (id) => {
    this.setState((prev) => ({
      tasks: prev.tasks.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      ),
    }));
  };

  render() {
    const { tasks, newTask } = this.state;

    return (
      <div style={styles.card}>
        <h3 style={styles.title}>Task List</h3>

        {/* BUG #5 WAS HERE: missing key prop on mapped list items */}
        {/* React needs a stable, unique key on each list item */}
        <ul style={styles.list}>
          {tasks.map((task) => (
            // FIXED: key={task.id} is now present
            <li key={task.id} style={styles.item} onClick={() => this.toggleTask(task.id)}>
              <span style={{ textDecoration: task.done ? "line-through" : "none", color: task.done ? "#aaa" : "#111" }}>
                {task.text}
              </span>
            </li>
          ))}
        </ul>

        <div style={styles.inputRow}>
          <input
            style={styles.input}
            value={newTask}
            onChange={this.handleInput}
            placeholder="Add a task..."
          />
          <button style={styles.addBtn} onClick={this.addTask}>Add</button>
        </div>
      </div>
    );
  }
}

const styles = {
  card: {
    border: "1px solid #ccc", borderRadius: "6px",
    padding: "20px", backgroundColor: "#fff",
  },
  title: { fontSize: "1rem", color: "#555", marginBottom: "12px" },
  list: { listStyle: "none", padding: 0, margin: "0 0 12px", minHeight: "60px" },
  item: {
    padding: "8px 0", borderBottom: "1px solid #eee",
    cursor: "pointer", fontSize: "0.9rem",
  },
  inputRow: { display: "flex", gap: "8px" },
  input: {
    flex: 1, padding: "6px 10px", border: "1px solid #ccc",
    borderRadius: "4px", fontSize: "0.9rem",
  },
  addBtn: {
    padding: "6px 14px", backgroundColor: "#222", color: "#fff",
    border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "0.9rem",
  },
};

export default TaskList;
