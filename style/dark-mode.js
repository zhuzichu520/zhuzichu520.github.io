document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.createElement("button");
    toggle.className = "dark-mode-toggle";
    toggle.textContent = "\u{1F319} Dark";

    var saved = localStorage.getItem("fluentui-dark-mode");
    if (saved === "true") {
        document.body.classList.add("dark-mode");
        toggle.textContent = "\u{2600}\u{FE0F} Light";
    }

    toggle.addEventListener("click", function () {
        var isDark = document.body.classList.toggle("dark-mode");
        localStorage.setItem("fluentui-dark-mode", isDark);
        toggle.textContent = isDark ? "\u{2600}\u{FE0F} Light" : "\u{1F319} Dark";
    });

    var titleRow = document.querySelector(".mdl-layout__header-row");
    if (titleRow) {
        titleRow.appendChild(toggle);
    }
});
