import React, { useState } from "react";
import Papa from 'papaparse';
import { Button, Typography } from '@mui/material';
import DataTable from '../components/DataTable';
import TableView from "../components/TableView";

export default function DataCleaningAndFiltering() {
  const [status, setStatus] = useState("Waiting for process...");
  const [progress, setProgress] = useState(0);

  // Temporary mock function until API is ready
  const startCleaning = () => {
    setStatus("Cleaning in progress...");
    let p = 0;
    const interval = setInterval(() => {
      p += 10;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setStatus("Cleaning complete ✅");
      }
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-10">
      <h1 className="text-2xl font-bold mb-4">Data Cleaning & Filtering</h1>

      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md">
        <p className="text-gray-600 mb-2">{status}</p>
        <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
          <div
            className="bg-blue-500 h-4 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <button
          onClick={startCleaning}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          Start Cleaning
        </button>
      </div>
    </div>
  );
}
