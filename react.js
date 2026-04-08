const { useState } = React;

function Form() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !amount) {
      alert("Fill all fields");
      return;
    }

    window.addTransaction({
      title,
      amount: parseFloat(amount),
      type
    });

    setTitle("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Title" />
      <input value={amount} onChange={(e)=>setAmount(e.target.value)} placeholder="Amount" type="number" />
      <select value={type} onChange={(e)=>setType(e.target.value)}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <button type="submit">Add Transaction</button>
    </form>
  );
}

ReactDOM.createRoot(document.getElementById("reactForm")).render(<Form />);