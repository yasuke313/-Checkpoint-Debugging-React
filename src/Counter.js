import React, { Component } from "react";

// BUG #1: Counter starts at undefined because prop name is mismatched
// The parent passes "startValue" but this component reads "initialValue"
class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      // BUG #1 HERE: should be this.props.startValue (matches what App.js passes)
      count: this.props.initialValue,
    };
  }

  increment = () => {
    // BUG #2 HERE: Direct state mutation — never mutate state directly.
    // This won't trigger a re-render.
    // this.state.count = this.state.count + 1;    ← BUGGY LINE (commented out for now)
    // FIXED version below:
    this.setState((prev) => ({ count: prev.count + 1 }));
  };

  decrement = () => {
    this.setState((prev) => ({ count: prev.count - 1 }));
  };

  render() {
    const { label } = this.props;
    const { count } = this.state;

    return (
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>{label}</h3>
        <p style={styles.countDisplay}>{count}</p>
        <div style={styles.btnRow}>
          <button style={styles.btn} onClick={this.decrement}>−</button>
          <button style={styles.btn} onClick={this.increment}>+</button>
        </div>
      </div>
    );
  }
}

Counter.defaultProps = {
  label: "Counter",
  startValue: 0,
};

const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "6px",
    padding: "20px",
    minWidth: "160px",
    textAlign: "center",
    backgroundColor: "#fff",
  },
  cardTitle: { fontSize: "1rem", color: "#555", marginBottom: "12px" },
  countDisplay: { fontSize: "2.5rem", fontWeight: "bold", color: "#222", margin: "8px 0" },
  btnRow: { display: "flex", justifyContent: "center", gap: "12px" },
  btn: {
    width: "36px", height: "36px", fontSize: "1.2rem",
    border: "1px solid #aaa", borderRadius: "4px",
    backgroundColor: "#f0f0f0", cursor: "pointer",
  },
};

export default Counter;
