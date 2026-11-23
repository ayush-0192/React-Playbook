import { useState } from "react";
import "./styles.css";

export default function App() {
  const [input, setInput] = useState("");
  const [counters, setCounters] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [assignmentMessage, setAssignmentMessage] = useState("");

  const initialized = counters.length > 0;

  const handleSubmit = () => {
    const value = Number(input);

    // Validate input
    if (!input || value <= 0 || !Number.isInteger(value)) {
      return;
    }

    // Initialize counters
    if (!initialized) {
      setCounters(Array(value).fill(0));
      setInput("");
      setAssignmentMessage("");
      return;
    }

    // Find counter with minimum items
    const minQuantity = Math.min(...counters);
    const counterIndex = counters.indexOf(minQuantity);

    // Update counter totals
    const updatedCounters = [...counters];
    updatedCounters[counterIndex] += value;

    setCounters(updatedCounters);

    // Store customer
    const customer = {
      id: customers.length + 1,
      quantity: value,
      counter: counterIndex + 1,
    };

    setCustomers((prev) => [...prev, customer]);

    // Assignment message
    setAssignmentMessage(
      `Customer assigned to Counter ${counterIndex + 1}`
    );

    // Reset input
    setInput("");
  };

  return (
    <div
      className="billing-container"
      data-testid="billing-container"
    >
      <h2 data-testid="heading">Billing Counter System</h2>

      <div className="input-section">
        <input
          data-testid={initialized ? "quantity-input" : "counter-input"}
          type="number"
          min="1"
          value={input}
          placeholder={
            initialized
              ? "Enter quantity of items"
              : "Enter number of counters"
          }
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          data-testid={
            initialized
              ? "add-customer-button"
              : "set-counter-button"
          }
          onClick={handleSubmit}
        >
          {initialized ? "Add Customer" : "Set Counter"}
        </button>
      </div>

      {/* Assignment message */}
      {assignmentMessage && (
        <p data-testid="assignment-msg">
          {assignmentMessage}
        </p>
      )}

      {/* Counters */}
      {initialized && (
        <div className="counters-section">
          <h3>Counters</h3>

          {counters.map((quantity, index) => (
            <div data-testid="counter-heading" key={index}>
              Counter {index + 1}: {quantity} items
            </div>
          ))}
        </div>
      )}

      {/* Customers */}
      {customers.length > 0 && (
        <div className="customers-section">
          {customers.map((customer) => (
            <div data-testid="customer-box" key={customer.id}>
              {customer.quantity}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}