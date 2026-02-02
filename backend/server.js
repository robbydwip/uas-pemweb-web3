const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/transactions", (req, res) => {
  const dummyTransactions = [
    {
      id: 1,
      from: "0x123...abc",
      amount: "0.5 ETH",
      timestamp: "2026-02-02 22:00",
    },
    {
      id: 2,
      from: "0x456...def",
      amount: "1.2 ETH",
      timestamp: "2026-02-02 22:15",
    },
    {
      id: 3,
      from: "0x789...ghi",
      amount: "0.8 ETH",
      timestamp: "2026-02-02 22:30",
    },
  ];

  res.json({
    status: "success",
    data: dummyTransactions,
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
