import { TrashCollectionInput } from '../logic/trashCollectionCalculations';
interface Props { inputs: TrashCollectionInput; onInputChange: (inputs: Partial<TrashCollectionInput>) => void; }
export default function InputCard({ inputs, onInputChange }: Props) {
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Your Information</h2>
            <div className="input-grid">
                <div className="input-group">
                    <label htmlFor="binSize">Bin Size</label>
                    <select id="binSize" value={inputs.binSize} onChange={e => onInputChange({ binSize: e.target.value as TrashCollectionInput['binSize'] })}>
                        <option value="small">Small (35 gal)</option><option value="standard">Standard (65 gal)</option><option value="large">Large (95 gal)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="frequency">Pickup Frequency</label>
                    <select id="frequency" value={inputs.frequency} onChange={e => onInputChange({ frequency: e.target.value as TrashCollectionInput['frequency'] })}>
                        <option value="weekly">Weekly</option><option value="biweekly">Every Two Weeks</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="recycling">Recycling Service</label>
                    <select id="recycling" value={inputs.recycling} onChange={e => onInputChange({ recycling: e.target.value as TrashCollectionInput['recycling'] })}>
                        <option value="no">No</option><option value="yes">Yes</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="bulkPickup">Bulk Item Pickup</label>
                    <select id="bulkPickup" value={inputs.bulkPickup} onChange={e => onInputChange({ bulkPickup: e.target.value as TrashCollectionInput['bulkPickup'] })}>
                        <option value="no">No</option><option value="yes">Yes (monthly)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="region">Cost Region</label>
                    <select id="region" value={inputs.region} onChange={e => onInputChange({ region: e.target.value as TrashCollectionInput['region'] })}>
                        <option value="low">Low cost area</option><option value="average">Average cost area</option><option value="high">High cost area</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
