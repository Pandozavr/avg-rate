interface RateCardProps {
  title: string;
  value: number | null;
  highlight?: boolean;
}

function RateCard({ title, value, highlight = false }: RateCardProps) {
  return (
    <div className={`rate-card ${highlight ? 'highlight' : ''}`}>
      <h2>{title}</h2>
      <p className="rate-value">{value?.toFixed(4) || '-'}</p>
      <p className="rate-label">BYN/USD</p>
    </div>
  );
}

export default RateCard;

