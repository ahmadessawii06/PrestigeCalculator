const budgetForm = document.getElementById('budgetForm');
const budgetPrestige = document.getElementById('budgetPrestige');
const balanceInput = document.getElementById('availableBalance');
const budgetError = document.getElementById('budgetError');
const budgetResults = document.getElementById('budgetResults');
const budgetStatus = document.getElementById('budgetStatus');

budgetForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const budget = Prestige.parseBudget(balanceInput.value);

    if (budget === null) {
        budgetError.hidden = false;
        budgetError.textContent = 'Enter a non-negative balance with B or T, such as 750B or 10T.';
        balanceInput.setAttribute('aria-invalid', 'true');
        balanceInput.focus();
        return;
    }

    const current = BigInt(budgetPrestige.value);
    const target = Prestige.affordableTarget(current, budget);
    const totals = Prestige.totals(current, target);
    const remaining = budget - totals.money;
    const nextLevel = target + 1n;
    const nextCost = Prestige.totals(target, nextLevel).money;
    const needed = nextCost - remaining;
    const formatMoney = Prestige.formatExactMoney;
    const earnedTokens = totals.tokens === 0n ? '0' : Prestige.formatTokens(totals.tokens);

    document.getElementById('reachablePrestige').textContent = target;
    document.getElementById('budgetLevels').textContent = totals.levels;
    document.getElementById('balanceSpent').textContent = formatMoney(totals.money);
    document.getElementById('balanceLeft').textContent = formatMoney(remaining);
    document.getElementById('budgetTokens').textContent = earnedTokens;
    document.getElementById('budgetNextLevel').textContent =
        `Prestige ${nextLevel} costs ${formatMoney(nextCost)}. You need ${formatMoney(needed)} more to reach it.`;
    budgetResults.hidden = false;
    budgetStatus.textContent = `Reachable Prestige ${target}. ${formatMoney(remaining)} balance left. ${earnedTokens} tokens earned.`;
});

balanceInput.addEventListener('input', () => {
    budgetError.hidden = true;
    balanceInput.removeAttribute('aria-invalid');
});
