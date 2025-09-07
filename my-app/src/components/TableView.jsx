// src/components/TableView.jsx
import React from "react";

export default function TableView({ data }) {
  if (!data || data.length === 0) {
    return <p>No data available</p>;
  }

  const headers = Object.keys(data[0]);

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            {headers.map((key) => (
              <th
                key={key}
                style={{
                  border: "1px solid #ccc",
                  padding: "8px",
                  backgroundColor: "#333",
                  color: "#fff",
                }}
              >
                {key}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {headers.map((key) => (
                <td
                  key={key}
                  style={{
                    border: "1px solid #ccc",
                    padding: "8px",
                    color: "#eee",
                  }}
                >
                  {row[key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
