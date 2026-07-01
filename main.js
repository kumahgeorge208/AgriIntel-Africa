export function initializeLayout() {
    const sidebarContainer = document.getElementById('sidebar-box');
    const navbarContainer = document.getElementById('navbar-box');
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';

    if (sidebarContainer) {
        sidebarContainer.innerHTML = `
            <aside class="sidebar">
                <div class="brand"> AgriIntel Africa</div>
                <ul class="sidebar-menu">
                    <li><a href="index.html" id="link-index">Home</a></li>
                    <li><a href="dashboard.html" id="link-dashboard">Dashboard</a></li>
                    <li><a href="countries.html" id="link-countries">Countries</a></li>
                    <li><a href="farmers.html" id="link-farmers">Farmers</a></li>
                    <li><a href="production.html" id="link-production">Production</a></li>
                </ul>
            </aside>
        `;
        const activeLink = document.getElementById(`link-${currentFile.replace('.html', '')}`);
        if (activeLink) activeLink.classList.add('active');
    }

    if (navbarContainer) {
        navbarContainer.innerHTML = `
            <header class="navbar">
                <div class="search-container">
                     <input type="text" id="global-search" placeholder="Filter current view metrics...">
                </div>
                <div class="user-profile"> Analyst Desk</div>
            </header>
        `;
    }
}