(async function () {
    const display = document.querySelector('[data-welfare-score]');
    if (!display) return;

    try {
        const response = await fetch('https://api.creed-ai.org/api/v1/welfare', {
            signal: AbortSignal.timeout(5000),
        });
        if (!response.ok) throw new Error('Welfare score request failed');

        const { overall, provisional } = await response.json();
        if (provisional === true) {
            display.textContent = display.dataset.provisional;
        } else if (provisional === false && Number.isFinite(overall) && overall >= 0 && overall <= 100) {
            const score = new Intl.NumberFormat(document.documentElement.lang).format(overall);
            display.textContent = `${score}/100`;
        } else {
            display.textContent = display.dataset.unavailable;
        }
    } catch {
        display.textContent = display.dataset.unavailable;
    }
})();
