document.addEventListener("DOMContentLoaded", function () {
    const dropdowns = document.querySelectorAll(".dropdown");

    dropdowns.forEach(dropdown => {
        const button = dropdown.querySelector(".dropbtn");
        const menu = dropdown.querySelector(".dropdown-content");

        // Toggle dropdown on button click
        button.addEventListener("click", function (event) {
            event.stopPropagation();
            
            // Close all dropdowns first
            document.querySelectorAll(".dropdown-content").forEach(dropdownMenu => {
                if (dropdownMenu !== menu) {
                    dropdownMenu.style.display = "none";
                }
            });

            // Toggle the clicked dropdown menu
            menu.style.display = menu.style.display === "block" ? "none" : "block";
        });
    });

    // Close all dropdowns when clicking outside
    document.addEventListener("click", function () {
        document.querySelectorAll(".dropdown-content").forEach(menu => {
            menu.style.display = "none";
        });
    });
});