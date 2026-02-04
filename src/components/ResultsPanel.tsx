import { TrashCollectionResult } from '../logic/trashCollectionCalculations';
interface ResultsPanelProps { result: TrashCollectionResult; }
export default function ResultsPanel({ result }: ResultsPanelProps) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const bg = result.monthlyBillHigh <= 40 ? 'var(--color-positive)' : 'var(--color-negative)';
    return (
        <div className="results-panel" style={{ background: bg }}>
            <h2>Estimated Monthly Trash Collection Cost</h2>
            <div className="hero-number">{fmt(result.monthlyBillLow)} – {fmt(result.monthlyBillHigh)}</div>
            <div className="hero-label">your estimated monthly cost</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.baseCost)}</div><div className="stat-label">Base Service</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.monthlyBillLow * 12)} – {fmt(result.monthlyBillHigh * 12)}</div><div className="stat-label">Yearly Cost</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.nationalAverage)}</div><div className="stat-label">National Average</div></div>
            </div>
        </div>
    );
}
