import { useEffect, useState } from "react";
import axios from "axios";

const TransactionList = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/transactions")
      .then((res) => {
        setTransactions(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Gagal mengambil data transaksi:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Memuat data transaksi...</p>;

  return (
    <div className="grid">
      <h3>Daftar Transaksi</h3>
      {transactions.length > 0 ? (
        transactions.map((tx, index) => (
          <div key={index} className="card">
            <p>
              <b>ID:</b> {tx.id}
            </p>
            <p>
              <b>From:</b> {tx.from}
            </p>
            <p>
              <b>Amount:</b> {tx.amount}
            </p>
            <p>
              <small>{tx.timestamp}</small>
            </p>
          </div>
        ))
      ) : (
        <p>Tidak ada transaksi ditemukan.</p>
      )}
    </div>
  );
};

export default TransactionList;
