import { Card, CardContent, Typography } from '@mui/material';
import './SummaryCard.css';

function SummaryCard({ title, value, color }) {
  return (
    <Card className="summary-card" style={{ backgroundColor: color }}>
      <CardContent>
        <Typography>{title}</Typography>
        <Typography variant="h4">{value}</Typography>
      </CardContent>
    </Card>
  );
}

export default SummaryCard;