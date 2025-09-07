import { Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';

export default function DataTable({ data }) {
  if (!data || data.length === 0) return null;
  const columns = Object.keys(data[0]);

  return (
    <Table size="small">
      <TableHead>
        <TableRow>
          {columns.map(col => <TableCell key={col}>{col}</TableCell>)}
        </TableRow>
      </TableHead>
      <TableBody>
        {data.map((row, i) => (
          <TableRow key={i}>
            {columns.map(col => <TableCell key={col}>{row[col]}</TableCell>)}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
