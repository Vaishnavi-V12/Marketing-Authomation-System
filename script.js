

/* ==========================================
   MARKETFLOW - MARKETING AUTOMATION SYSTEM
   COMPLETE JAVASCRIPT
========================================== */


/* ==========================================
   1. INITIAL DATA
========================================== */

const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);

const saveData = () => {
    localStorage.setItem("marketflowData", JSON.stringify({
        campaigns,
        subscribers,
        templates,
        workflows,
        landingPages,
        users,
        profile
    }));
};

const loadData = () => {
    try {
        const data = JSON.parse(localStorage.getItem("marketflowData"));
        if (!data) return;

        campaigns = data.campaigns || campaigns;
        subscribers = data.subscribers || subscribers;
        templates = data.templates || templates;
        workflows = data.workflows || workflows;
        landingPages = data.landingPages || landingPages;
        users = data.users || users;
        profile = data.profile || profile;
    } catch (error) {
        console.error("Unable to load saved data:", error);
    }
};


let campaigns = [
    {
        id: 1,
        name: "Welcome Campaign",
        type: "Email Marketing",
        audience: "New Subscribers",
        status: "Completed",
        date: "2026-12-10",
        openRate: 48
    },
    {
        id: 2,
        name: "Winter Special Offer",
        type: "Promotional",
        audience: "Customers",
        status: "In Progress",
        date: "2026-12-20",
        openRate: 42
    },
    {
        id: 3,
        name: "December Newsletter",
        type: "Newsletter",
        audience: "All Subscribers",
        status: "Scheduled",
        date: "2026-12-25",
        openRate: 0
    },
    {
        id: 4,
        name: "Product Launch",
        type: "Product Launch",
        audience: "VIP",
        status: "Draft",
        date: "2026-12-28",
        openRate: 0
    },
    {
        id: 5,
        name: "Customer Feedback",
        type: "Email Marketing",
        audience: "Customers",
        status: "Cancelled",
        date: "2026-12-15",
        openRate: 0
    }
];


let subscribers = [
    {
        id: 1,
        name: "Arun Kumar",
        email: "arun@example.com",
        segment: "Customers",
        status: "Active",
        date: "2026-11-10"
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@example.com",
        segment: "VIP",
        status: "Active",
        date: "2026-11-12"
    },
    {
        id: 3,
        name: "Rahul Das",
        email: "rahul@example.com",
        segment: "Leads",
        status: "Inactive",
        date: "2026-11-15"
    },
    {
        id: 4,
        name: "Sneha Raj",
        email: "sneha@example.com",
        segment: "Customers",
        status: "Active",
        date: "2026-11-18"
    },
    {
        id: 5,
        name: "Karthik S",
        email: "karthik@example.com",
        segment: "VIP",
        status: "Active",
        date: "2026-11-20"
    }
];


let templates = [
    {
        id: 1,
        name: "Welcome Email",
        subject: "Welcome to our community!",
        content: "Hello! Thank you for joining our community."
    },
    {
        id: 2,
        name: "Announcement",
        subject: "Something exciting is here!",
        content: "We have exciting news to share with you."
    },
    {
        id: 3,
        name: "Promotional Email",
        subject: "Discover something special.",
        content: "Explore our latest offers and updates."
    }
];


let workflows = [
    {
        id: 1,
        name: "Welcome Sequence",
        type: "Welcome Sequence",
        trigger: "New Subscriber",
        status: "Active"
    },
    {
        id: 2,
        name: "Lead Nurturing",
        type: "Lead Nurturing",
        trigger: "Form Submission",
        status: "Active"
    },
    {
        id: 3,
        name: "Abandoned Cart",
        type: "Abandoned Cart",
        trigger: "Cart Abandoned",
        status: "Paused"
    }
];


let landingPages = [
    {
        id: 1,
        name: "Product Launch Page",
        description: "Discover our latest product launch.",
        campaign: "Product Launch",
        status: "Published"
    },
    {
        id: 2,
        name: "Community Page",
        description: "Join our growing community.",
        campaign: "Welcome Campaign",
        status: "Published"
    },
    {
        id: 3,
        name: "Special Offers",
        description: "Explore exclusive promotional offers.",
        campaign: "Winter Special Offer",
        status: "Draft"
    }
];


let users = [
    {
        id: 1,
        name: "Admin User",
        email: "admin@marketflow.com",
        role: "Administrator",
        status: "Active"
    },
    {
        id: 2,
        name: "Marketing Manager",
        email: "manager@marketflow.com",
        role: "Marketing Manager",
        status: "Active"
    }
];


let profile = {
    name: "Admin User",
    email: "admin@marketflow.com"
};


let performanceChart = null;
let statusChart = null;
let analyticsChart = null;


/* ==========================================
   2. COMMON FUNCTIONS
========================================== */

function refreshIcons() {
    if (window.lucide) {
        lucide.createIcons();
    }
}


function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


function getStatusClass(status) {
    return "status-" + status.toLowerCase().replace(/\s+/g, "-");
}


function statusBadge(status) {
    return `<span class="status-badge ${getStatusClass(status)}">${escapeHTML(status)}</span>`;
}


function showEmpty(message) {
    return `
        <tr>
            <td colspan="6">
                <div class="empty-state">${escapeHTML(message)}</div>
            </td>
        </tr>
    `;
}


function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add("open");
}


function closeModal(modal) {
    if (modal) modal.classList.remove("open");
}


$$("[data-close-modal]").forEach(button => {
    button.addEventListener("click", () => {
        closeModal(button.closest(".modal-overlay"));
    });
});


$$(".modal-overlay").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeModal(modal);
        }
    });
});


/* ==========================================
   3. PAGE NAVIGATION
========================================== */

function navigateTo(pageName) {
    const page = document.getElementById(pageName);

    if (!page) return;

    $$(".page").forEach(section => {
        section.classList.remove("active-page");
    });

    page.classList.add("active-page");

    $$(".nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    const title = page.querySelector("h1");

    $("#pageTitle").textContent = title
        ? title.textContent
        : "Dashboard";

    $("#sidebar").classList.remove("sidebar-open");

    if (pageName === "dashboard") {
        updateDashboard();
    }

    if (pageName === "analytics") {
        renderAnalyticsChart();
    }

    if (pageName === "reports") {
        renderReports();
    }

    refreshIcons();
}


$$(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
        navigateTo(button.dataset.page);
    });
});


$$("[data-page]").forEach(button => {
    if (button.classList.contains("nav-item")) return;

    button.addEventListener("click", () => {
        navigateTo(button.dataset.page);
    });
});


$("#menuToggle").addEventListener("click", () => {
    $("#sidebar").classList.toggle("sidebar-open");
});


/* ==========================================
   4. DASHBOARD
========================================== */

function updateDashboard() {

    $("#totalCampaigns").textContent = campaigns.length;

    $("#totalSubscribers").textContent =
        subscribers.length.toLocaleString("en-IN");

    renderRecentCampaigns();
    renderPerformanceChart();
    renderStatusChart();
}


function renderRecentCampaigns() {

    const table = $("#recentCampaignTable");

    const recent = [...campaigns].slice(-5).reverse();

    table.innerHTML = recent.length
        ? recent.map(campaign => `
            <tr>
                <td><strong>${escapeHTML(campaign.name)}</strong></td>
                <td>${escapeHTML(campaign.type)}</td>
                <td>${statusBadge(campaign.status)}</td>
                <td>${campaign.openRate}%</td>
                <td>${escapeHTML(campaign.date || "-")}</td>
            </tr>
        `).join("")
        : showEmpty("No campaigns available.");

}


function renderPerformanceChart() {

    const canvas = $("#performanceChart");

    if (!canvas || !window.Chart) return;

    if (performanceChart) performanceChart.destroy();

    performanceChart = new Chart(canvas, {
        type: "line",

        data: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],

            datasets: [
                {
                    label: "Open Rate",
                    data: [32, 39, 35, 45, 42, 50, 47],
                    borderColor: "#DC2626",
                    backgroundColor: "rgba(220,38,38,.10)",
                    fill: true,
                    tension: .4
                },

                {
                    label: "Click Rate",
                    data: [15, 19, 17, 23, 20, 26, 24],
                    borderColor: "#F59E0B",
                    backgroundColor: "rgba(245,158,11,.08)",
                    fill: true,
                }
            ]
        },
    });
}

        
