document.addEventListener("DOMContentLoaded", function () {
    const table = document.querySelector(".fpv-table");
    if (!table) return;

    const rows = table.querySelectorAll("tbody tr");
    const cells = table.querySelectorAll("tbody td");

    let activeValue = null;
    let activeCell = null;

    // Restore cell original HTML
    function revertCellHTML() {
        cells.forEach(td => {
            td.innerHTML = td.getAttribute("data-original") || td.innerHTML;
        });
    }

    // Store original cell contents once
    cells.forEach(td => {
        td.setAttribute("data-original", td.innerHTML);
    });

    function resetTable() {
        revertCellHTML();
        rows.forEach(r => r.classList.remove("fpv-dim-row"));
        if (activeCell) activeCell.classList.remove("fpv-active-cell");
        activeCell = null;
        activeValue = null;
    }

    function highlightValue(value, clicked) {
        resetTable();
        activeValue = value.toLowerCase();
        activeCell = clicked;
        clicked.classList.add("fpv-active-cell");

        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            if (!text.includes(activeValue)) {
                row.classList.add("fpv-dim-row");
            }
        });

        // Tagging matches
        cells.forEach(td => {
            const original = td.getAttribute("data-original");
            if (!original) return;

            const regex = new RegExp(`(${value})`, "gi");
            const replaced = original.replace(regex, `<span class="fpv-tag">$1</span>`);

            td.innerHTML = replaced;
        });
    }

    cells.forEach(td => {
        td.addEventListener("click", function (e) {
            const val = this.textContent.trim();
            if (!val) return;

            if (activeCell === this) {
                resetTable();
                return;
            }

            highlightValue(val, this);
        });
    });

    document.addEventListener("click", function (e) {
        if (!table.contains(e.target)) resetTable();
    });
});