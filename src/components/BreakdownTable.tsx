import { TrashCollectionResult, TrashCollectionInput } from '../logic/trashCollectionCalculations';
interface Props { result: TrashCollectionResult; inputs: TrashCollectionInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const binLabels: Record<string, string> = { small: 'Small (35 gal)', standard: 'Standard (65 gal)', large: 'Large (95 gal)' };
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Cost Breakdown</h2>
            <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead>
            <tbody>
                <tr><td>Bin Size</td><td style={{ textAlign: 'right' }}>{binLabels[inputs.binSize]}</td></tr>
                <tr><td>Pickup Frequency</td><td style={{ textAlign: 'right' }}>{inputs.frequency === 'weekly' ? 'Weekly' : 'Every Two Weeks'}</td></tr>
                <tr><td>Recycling Service</td><td style={{ textAlign: 'right' }}>{inputs.recycling === 'yes' ? 'Yes' : 'No'}</td></tr>
                <tr><td>Bulk Pickup</td><td style={{ textAlign: 'right' }}>{inputs.bulkPickup === 'yes' ? 'Yes' : 'No'}</td></tr>
                <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Base Service</td><td style={{ textAlign: 'right' }}>{fmt(result.baseCost)}</td></tr>
                {result.recyclingCost > 0 && <tr><td>Recycling</td><td style={{ textAlign: 'right' }}>{fmt(result.recyclingCost)}</td></tr>}
                {result.bulkCost > 0 && <tr><td>Bulk Pickup</td><td style={{ textAlign: 'right' }}>{fmt(result.bulkCost)}</td></tr>}
                <tr style={{ fontWeight: 700, fontSize: '1.1rem', color: result.monthlyBillHigh <= 40 ? 'var(--color-positive)' : 'var(--color-negative)' }}><td>Monthly Bill</td><td style={{ textAlign: 'right' }}>{fmt(result.monthlyBillLow)} – {fmt(result.monthlyBillHigh)}</td></tr>
            </tbody></table>
        </div>
    );
}
