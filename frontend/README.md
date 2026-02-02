# UAS WEB3 - Aplikasi Donasi DApp (Sepolia Testnet)

Proyek ini adalah aplikasi Decentralized Application (DApp) sederhana untuk melakukan donasi menggunakan Smart Contract di jaringan Sepolia.

## Struktur Proyek

- `smart-contracts/`: Berisi kode Solidity (Donation.sol).
- `backend/`: Server Node.js/Express untuk menyediakan data transaksi dummy.
- `frontend/`: Aplikasi React untuk antarmuka pengguna dan koneksi MetaMask.

## Cara Menjalankan Proyek

### 1. Smart Contract

- Smart Contract telah di-deploy ke jaringan Sepolia.
- Alamat Kontrak: `0x13AD...` (Sesuaikan dengan alamat kontrakmu).
- Compiler: Solidity 0.8.19 (EVM Version: Paris).

### 2. Backend (API)

Masuk ke folder backend dan jalankan server:

```bash
cd backend
npm install
node server.js
```
