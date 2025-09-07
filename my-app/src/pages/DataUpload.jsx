import { useState } from 'react';
import Papa from 'papaparse';
import { Button, Typography } from '@mui/material';
import DataTable from '../components/DataTable';
import TableView from "../components/TableView";


export default function DataUpload() {
  const [rawCounts, setRawCounts] = useState(null);
  const [metadata, setMetadata] = useState(null);

  const handleFileUpload = (event, setData) => {
    const file = event.target.files[0];
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: results => {
        setData(results.data);
      },
    });
  };

  return (
    <div style={{ padding: 40 }}>
      <Typography variant="h4">Upload Data Files</Typography>

      <div>
        <Typography variant="h6">Raw Counts</Typography>
        <input type="file" accept=".csv,.tsv,.txt" onChange={e => handleFileUpload(e, setRawCounts)} />
      </div>

      <div>
        <Typography variant="h6">Metadata</Typography>
        <input type="file" accept=".csv,.tsv,.txt" onChange={e => handleFileUpload(e, setMetadata)} />
      </div>

      {rawCounts && (
        <>
          <Typography variant="h5" style={{ marginTop: 30 }}>Raw Counts Preview</Typography>
          <DataTable data={rawCounts.slice(0, 5)} />
        </>
      )}

      {metadata && (
        <>
          <Typography variant="h5" style={{ marginTop: 30 }}>Metadata Preview</Typography>
          <DataTable data={metadata.slice(0, 5)} />
        </>
      )}
    </div>
  );
}
