const targetForm = document.getElementById('targetForm');
const currentInput = document.getElementById('currentPres');
const targetInput = document.getElementById('targetPres');
const targetError = document.getElementById('targetError');
const summary = document.getElementById('summarySection');
const details = document.getElementById('resultBox');
const rows = document.getElementById('resultTable');
const totalRow = document.getElementById('resultTotals');
const pagination = document.getElementById('resultPagination');
const previous = document.getElementById('previousResults');
const next = document.getElementById('nextResults');
const range = document.getElementById('resultRange');
const pageSize = 50n;

let result;
let firstOnPage;

function rowMarkup(label, totals, isTotal = false) {
    return `
        <tr${isTotal ? ' class="total-row"' : ''}>
            <td${isTotal ? '' : ' class="prestige-level"'}>${label}</td>
            <td class="money-value">${Prestige.formatMoney(totals.money)}</td>
            <td class="token-value">${Prestige.formatTokens(totals.tokens)}</td>
            <td class="key-value">${totals.keys}</td>
        </tr>
    `;
}

function renderPage() {
    const lastOnPage = firstOnPage + pageSize - 1n;
    const last = lastOnPage < result.target ? lastOnPage : result.target;
    const markup = [];

    for (let level = firstOnPage; level <= last; level++) {
        markup.push(rowMarkup(level, Prestige.totals(level - 1n, level)));
    }

    rows.innerHTML = markup.join('');
    totalRow.innerHTML = rowMarkup('Total', result.totals, true);
    pagination.hidden = result.totals.levels <= pageSize;
    previous.disabled = firstOnPage === result.current + 1n;
    next.disabled = last === result.target;
    range.textContent = `Prestige ${firstOnPage}–${last}`;
    rows.closest('.table-container').scrollTop = 0;
}

targetForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const current = BigInt(currentInput.value);
    const target = BigInt(targetInput.value);

    if (target <= current) {
        targetError.hidden = false;
        targetError.textContent = 'Target Prestige must be greater than Current Prestige.';
        targetInput.setAttribute('aria-invalid', 'true');
        targetInput.focus();
        return;
    }

    const totals = Prestige.totals(current, target);
    result = { current, target, totals };
    firstOnPage = current + 1n;

    document.getElementById('summaryLevels').textContent = totals.levels;
    document.getElementById('summaryMoney').textContent = Prestige.formatMoney(totals.money);
    document.getElementById('summaryTokens').textContent = Prestige.formatTokens(totals.tokens);
    document.getElementById('summaryKeys').textContent = totals.keys;
    document.getElementById('targetStatus').textContent =
        `${totals.levels} levels. Required balance ${Prestige.formatMoney(totals.money)}. Detailed Results are available.`;
    summary.hidden = false;
    details.open = false;
    details.hidden = false;
    rows.replaceChildren();
    totalRow.replaceChildren();
});

targetForm.addEventListener('input', () => {
    targetError.hidden = true;
    targetInput.removeAttribute('aria-invalid');
});

details.addEventListener('toggle', () => {
    if (details.open && result && !rows.childElementCount) {
        renderPage();
    }
});

previous.addEventListener('click', () => {
    firstOnPage -= pageSize;
    renderPage();
});

next.addEventListener('click', () => {
    firstOnPage += pageSize;
    renderPage();
});
