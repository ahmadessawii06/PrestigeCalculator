const Prestige = (() => {
    const billion = 1_000_000_000n;
    const trillion = 1_000n * billion;
    const baseCost = 10n * billion;
    const baseTokens = 250_000n;
    const tokenIncrease = 50_000n;
    const firstKeyLevel = 10n;

    function costBetween(current, target) {
        const levelSum = (target - current) * (current + target + 1n) / 2n;
        return baseCost * levelSum;
    }

    function totals(current, target) {
        const levels = target - current;
        const keyStart = firstKeyLevel - 1n;
        const lastLevelWithoutKey = current > keyStart ? current : keyStart;

        return {
            levels,
            money: costBetween(current, target),
            tokens: levels * (2n * baseTokens + (current + target - 1n) * tokenIncrease) / 2n,
            keys: target > lastLevelWithoutKey ? target - lastLevelWithoutKey : 0n,
        };
    }

    function parseBudget(value) {
        const match = value.trim().match(/^(\d+(?:\.\d+)?|\.\d+)\s*([bt])$/i);
        if (!match) {
            return null;
        }

        const [, amount, unit] = match;
        const decimals = unit.toUpperCase() === 'T' ? 12 : 9;
        const [whole, fraction = ''] = amount.split('.');
        if (fraction.length > decimals) {
            return null;
        }

        return BigInt(whole + fraction.padEnd(decimals, '0'));
    }

    function affordableTarget(current, budget) {
        let lower = current;
        let upper = current + budget / (baseCost * (current + 1n));

        while (lower < upper) {
            const middle = (lower + upper + 1n) / 2n;
            if (costBetween(current, middle) <= budget) {
                lower = middle;
            } else {
                upper = middle - 1n;
            }
        }

        return lower;
    }

    function formatRounded(value, divisor, places, suffix) {
        const scale = 10n ** BigInt(places);
        const rounded = (value * scale + divisor / 2n) / divisor;
        const digits = places ? '.' + String(rounded % scale).padStart(places, '0') : '';
        return `${rounded / scale}${digits}${suffix}`;
    }

    function formatMoney(value) {
        return value < trillion ? formatRounded(value, billion, 1, 'B') : formatRounded(value, trillion, 2, 'T');
    }

    function formatExactMoney(value) {
        const useTrillions = value >= trillion;
        const unit = useTrillions ? trillion : billion;
        const places = useTrillions ? 12 : 9;
        const fraction = String(value % unit).padStart(places, '0').replace(/0+$/, '');
        const amount = fraction ? `${value / unit}.${fraction}` : String(value / unit);
        return `${amount}${useTrillions ? 'T' : 'B'}`;
    }

    function formatTokens(value) {
        return value < 1_000_000n ? formatRounded(value, 1_000n, 0, 'K') : formatRounded(value, 1_000_000n, 2, 'M');
    }

    return { totals, parseBudget, affordableTarget, formatMoney, formatExactMoney, formatTokens };
})();
