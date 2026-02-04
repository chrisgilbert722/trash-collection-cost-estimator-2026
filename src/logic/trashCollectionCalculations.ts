export interface TrashCollectionInput {
    binSize: 'small' | 'standard' | 'large';
    frequency: 'weekly' | 'biweekly';
    recycling: 'no' | 'yes';
    bulkPickup: 'no' | 'yes';
    region: 'low' | 'average' | 'high';
}

export interface TrashCollectionResult {
    monthlyBillLow: number;
    monthlyBillHigh: number;
    baseCost: number;
    recyclingCost: number;
    bulkCost: number;
    nationalAverage: number;
}

export const defaultValues: TrashCollectionInput = {
    binSize: 'standard',
    frequency: 'weekly',
    recycling: 'yes',
    bulkPickup: 'no',
    region: 'average'
};

export function calculateTrashCollection(input: TrashCollectionInput): TrashCollectionResult {
    const binCost: Record<string, number> = { small: 18, standard: 25, large: 35 };
    const frequencyMultiplier: Record<string, number> = { weekly: 1.0, biweekly: 0.65 };
    const regionMultiplier: Record<string, number> = { low: 0.85, average: 1.0, high: 1.35 };

    const baseCost = binCost[input.binSize] * frequencyMultiplier[input.frequency];
    const recyclingCost = input.recycling === 'yes' ? 8 : 0;
    const bulkCost = input.bulkPickup === 'yes' ? 15 : 0;

    const totalBase = baseCost + recyclingCost + bulkCost;
    const regionalCost = totalBase * regionMultiplier[input.region];

    const monthlyBillLow = Math.round(regionalCost * 0.9);
    const monthlyBillHigh = Math.round(regionalCost * 1.1);
    const nationalAverage = 35;

    return {
        monthlyBillLow,
        monthlyBillHigh,
        baseCost: Math.round(baseCost),
        recyclingCost,
        bulkCost,
        nationalAverage
    };
}
