import { Link } from 'react-router-dom';
import { Button } from '@mui/material';

export default function Home() {
  return (
    <div style={{ padding: 40 }}>
      <h1>RNA-seq Analysis Viewer</h1>
      <p>Explore your differential gene expression data visually.</p>
      <Button variant="contained" component={Link} to="/data">
        Start Analysis
      </Button>
    </div>
  );
}
