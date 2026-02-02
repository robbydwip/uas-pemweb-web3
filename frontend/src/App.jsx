import { useEffect, useState } from "react";
import { ethers } from "ethers";
import TransactionList from "./components/TransactionList";
import "./App.css";

const CONTRACT_ADDRESS = "0x3AD9c8875CbE0caa077BB32a3b20Fb10006212e0";

const ABI = [
  {
    inputs: [],
    name: "donate",
    outputs: [],
    stateMutability: "payable",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    name: "donors",
    outputs: [
      { internalType: "address", name: "addr", type: "address" },
      { internalType: "uint256", name: "amount", type: "uint256" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "getDonorCount",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "totalDonations",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
];

function App() {
  const [account, setAccount] = useState("");
  const [balance, setBalance] = useState("");
  const [error, setError] = useState("");

  const connectWallet = async () => {
    try {
      if (!window.ethereum) throw new Error("MetaMask tidak terdeteksi");
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      setAccount(accounts[0]);

      const bal = await provider.getBalance(accounts[0]);
      setBalance(ethers.formatEther(bal));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const sendDonation = async () => {
    try {
      setError("");
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);

      const tx = await contract.donate({ value: ethers.parseEther("0.001") });
      await tx.wait();

      alert("Donasi Berhasil!");
      connectWallet();
    } catch (err) {
      setError("Donasi gagal: " + (err.reason || err.message));
    }
  };

  return (
    <div className="container">
      <h1>DApp Donasi (Sepolia)</h1>
      <button onClick={connectWallet}>
        {account ? "Wallet Connected" : "Connect Wallet"}
      </button>
      {account && (
        <div className="wallet-info">
          <p>
            <b>Account:</b> {account}
          </p>
          <p>
            <b>Saldo:</b> {balance} ETH
          </p>
          <button onClick={sendDonation} className="btn-donate">
            Kirim Donasi (0.001 ETH)
          </button>
        </div>
      )}
      {error && <p className="error-box">{error}</p>}
      <hr />
      <TransactionList />
    </div>
  );
}

export default App;
