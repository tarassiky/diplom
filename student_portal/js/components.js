document.addEventListener("DOMContentLoaded", () => {
    // Определяем, находимся ли мы в папке teachers/
    const isInTeachers = location.pathname.includes("/teachers/");
    const basePath = isInTeachers ? "../" : "";

    const loadComponent = async (selector, path, callback) => {
        const el = document.querySelector(selector);
        if (!el) return;
        try {
            const response = await fetch(path);
            if (response.ok) {
                el.innerHTML = await response.text();
                if (callback) callback();
            }
        } catch (e) {
            console.error(`Ошибка загрузки ${path}:`, e);
        }
    };

    // Функция, которая "чинит" ссылки в зависимости от глубины папки
    const fixLinks = (container) => {
        if (!container) return;
        container.querySelectorAll("a[href]").forEach(a => {
            let href = a.getAttribute("href");
            // Не трогаем пустые, внешние и якорные ссылки
            if (!href || href.startsWith("http") || href.startsWith("#") || href.startsWith("mailto:")) return;

            // Если мы в папке teachers/ и ссылка ведёт на файл в корне — добавляем ../
            if (isInTeachers && !href.startsWith("../")) {
                // Если ссылка уже на teacher-страницу (например, teachers/vlasova.html), не трогаем
                if (!href.startsWith("teachers/")) {
                    a.setAttribute("href", "../" + href);
                }
            }
            // Если мы в корне, но ссылка почему-то ведёт на ../ — убираем это
            if (!isInTeachers && href.startsWith("../")) {
                a.setAttribute("href", href.replace("../", ""));
            }
        });
    };

    const initA11y = () => {
        const themeBtn = document.getElementById("theme-toggle");
        const fontInc = document.getElementById("font-inc");
        const fontDec = document.getElementById("font-dec");

        if (localStorage.getItem("theme") === "dark") {
            document.body.classList.add("dark-theme");
            if (themeBtn) themeBtn.textContent = "☀️";
        }
        if (themeBtn) {
            themeBtn.addEventListener("click", () => {
                document.body.classList.toggle("dark-theme");
                const isDark = document.body.classList.contains("dark-theme");
                localStorage.setItem("theme", isDark ? "dark" : "light");
                themeBtn.textContent = isDark ? "☀️" : "🌙";
            });
        }

        let currentFontSize = parseInt(localStorage.getItem("fontSize")) || 100;
        document.documentElement.style.fontSize = (currentFontSize / 100) * 16 + "px";

        if (fontInc) {
            fontInc.addEventListener("click", () => {
                if (currentFontSize < 150) {
                    currentFontSize += 10;
                    document.documentElement.style.fontSize = (currentFontSize / 100) * 16 + "px";
                    localStorage.setItem("fontSize", currentFontSize);
                }
            });
        }
        if (fontDec) {
            fontDec.addEventListener("click", () => {
                if (currentFontSize > 80) {
                    currentFontSize -= 10;
                    document.documentElement.style.fontSize = (currentFontSize / 100) * 16 + "px";
                    localStorage.setItem("fontSize", currentFontSize);
                }
            });
        }
    };

    // Загружаем шапку, потом чиним ссылки и включаем кнопки
    loadComponent("#header-placeholder", basePath + "includes/header.html", () => {
        const header = document.getElementById("header-placeholder");
        fixLinks(header);
        initA11y();
    });

    // Загружаем подвал и тоже чиним ссылки
    loadComponent("#footer-placeholder", basePath + "includes/footer.html", () => {
        const footer = document.getElementById("footer-placeholder");
        fixLinks(footer);
    });
});