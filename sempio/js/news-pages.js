(() => {
    const form = document.querySelector(".notice-search");
    const input = document.querySelector("#notice-search-input");
    const rows = [...document.querySelectorAll(".notice-page-row")];
    const noResult = document.querySelector(".notice-no-result");
    if (!form || !input || !rows.length) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const keyword = input.value.trim().toLocaleLowerCase("ko");
        let visibleCount = 0;
        rows.forEach((row) => {
            const matched = row.textContent.toLocaleLowerCase("ko").includes(keyword);
            row.hidden = !matched;
            if (matched) visibleCount += 1;
        });
        if (noResult) noResult.hidden = visibleCount !== 0;
    });
    input.addEventListener("input", () => {
        if (!input.value.trim()) {
            rows.forEach((row) => { row.hidden = false; });
            if (noResult) noResult.hidden = true;
        }
    });
})();