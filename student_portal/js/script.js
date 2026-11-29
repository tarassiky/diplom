document.addEventListener("DOMContentLoaded", () => {
    // Выпадающие меню (для мобильных или клика)
    document.querySelectorAll(".dropdown .dropbtn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const parent = btn.parentElement;
            parent.classList.toggle("active");
        });
    });

    // Закрываем меню при клике вне его
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".dropdown")) {
            document.querySelectorAll(".dropdown").forEach(d => d.classList.remove("active"));
        }
    });

    // Фильтры (для staff.html)
    document.querySelectorAll("[data-filter]").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("[data-filter]").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const value = btn.dataset.filter;
            document.querySelectorAll("[data-role]").forEach(card => {
                card.style.display = (value === "all" || card.dataset.role === value) ? "" : "none";
            });
        });
    });

    // Табы (для head.html и teacher pages)
    document.querySelectorAll("[data-tab]").forEach(tab => {
        tab.addEventListener("click", () => {
            document.querySelectorAll("[data-tab]").forEach(t => t.classList.remove("active"));
            document.querySelectorAll("[data-panel]").forEach(p => p.hidden = true);
            tab.classList.add("active");
            const panel = document.querySelector(`[data-panel="${tab.dataset.tab}"]`);
            if (panel) panel.hidden = false;
        });
    });
});