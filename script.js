
/* =====================================================
   MARKETFLOW - MARKETING AUTOMATION SYSTEM
   Complete JavaScript
===================================================== */

/* -------------------- INITIAL DATA -------------------- */

const defaultCampaigns = [
    {
        id: 1,
        name: "Welcome Email Series",
        type: "Email Marketing",
        audience: "New Subscribers",
        status: "Completed",
        date: "2026-12-15",
        openRate: 48.5
    },
    {
        id: 2,
        name: "Winter Sale Promotion",
        type: "Promotional",
        audience: "Customers",
        status: "In Progress",
        date: "2026-12-18",
        openRate: 42.3
    },
    {
        id: 3,
        name: "Monthly Newsletter",
        type: "Newsletter",
        audience: "All Subscribers",
        status: "Scheduled",
        date: "2026-12-25",
        openRate: 0
    },
    {
        id: 4,
        name: "New Product Launch",
        type: "Product Launch",
        audience: "VIP",
        status: "Draft",
        date: "2026-12-28",
        openRate: 0
    },
    {
        id: 5,
        name: "Customer Appreciation",
        type: "Email Marketing",
        audience: "Customers",
        status: "Completed",
        date: "2026-12-10",
        openRate: 51.2
    }
];

const defaultSubscribers = [
    { id: 1, name: "Arun Kumar", email: "arun@gmail.com", segment: "Customers", status: "Active", date: "2026-11-10" },
    { id: 2, name: "Priya Sharma", email: "priya@gmail.com", segment: "VIP", status: "Active", date: "2026-11-12" },
    { id: 3, name: "Rahul Verma", email: "rahul@gmail.com", segment: "Leads", status: "Active", date: "2026-11-15" },
    { id: 4, name: "Sneha Patel", email: "sneha@gmail.com", segment: "Customers", status: "Inactive", date: "2026-11-18" },
    { id: 5, name: "Karthik Raj", email: "karthik@gmail.com", segment: "VIP", status: "Active", date: "2026-11-20" }
];

const defaultTemplates = [
    {
        id: 1,
        name: "Welcome Email",
        subject: "Welcome to our community!",
        content: "Hello! Welcome to our community. We are happy to have you with us."
    },
    {
        id: 2,
        name: "Special Offer",
        subject: "A special offer just for you",
        content: "We have an exciting offer waiting for you. Explore it today!"
    },
    {
        id: 3,
        name: "Monthly Newsletter",
        subject: "Your monthly updates",
        content: "Here are the latest updates, news and highlights from our team."
    }
];

const defaultWorkflows = [
    { id: 1, name: "Welcome Sequence", type: "Welcome Sequence", trigger: "New Subscriber", status: "Active" },
    { id: 2, name: "Lead Nurturing", type: "Lead Nurturing", trigger: "Form Submission", status: "Active" },
    { id: 3, name: "Customer Follow-up", type: "Customer Follow-up", trigger: "Purchase Completed", status: "Paused" }
];

const defaultLandingPages = [
    { id: 1, name: "Winter Sale 2026", description: "Discover our winter collection and exclusive offers.", campaign: "Winter Sale Promotion", status: "Published" },
    { id: 2, name: "New Product Launch", description: "Explore our latest product collection.", campaign: "New Product Launch", status: "Draft" }
];

const defaultUsers = [
    { id: 1, name: "Admin User", email: "admin@marketflow.com", role: "Administrator", status: "Active" },
    { id: 2, name: "Marketing Manager", email: "manager@marketflow.com", role: "Marketing Manager", status: "Active" },
    { id: 3, name: "Content Editor", email: "editor@marketflow.com", role: "Editor", status: "Active" }
];

const defaultNotifications = [
    { id: 1, title: "Campaign completed", message: "Customer Appreciation campaign completed successfully.", read: false },
    { id: 2, title: "New subscriber", message: "A new subscriber joined your audience.", read: false },
    { id: 3, title: "Campaign scheduled", message: "Monthly Newsletter is scheduled.", read: true }
];

/* -------------------- STORAGE -------------------- */

function loadData(key, fallback) {
    try {
        const saved = localStorage.getItem("marketflow_" + key);
        return saved ? JSON.parse(saved) : structuredClone(fallback);
    } catch (error) {
        return structuredClone(fallback);
    }
}

let campaigns = loadData("campaigns", defaultCampaigns);
let subscribers = loadData("subscribers", defaultSubscribers);
let templates = loadData("templates", defaultTemplates);
let workflows = loadData("workflows", defaultWorkflows);
let landingPages = loadData("landingPages", defaultLandingPages);
let users = loadData("users", defaultUsers);
let notifications = loadData("notifications", defaultNotifications);

let performanceChart = null;
let statusChart = null;
let analyticsChart = null;

function saveData() {
    localStorage.setItem("marketflow_campaigns", JSON.stringify(campaigns));
    localStorage.setItem("marketflow_subscribers", JSON.stringify(subscribers));
    localStorage.setItem("marketflow_templates", JSON.stringify(templates));
    localStorage.setItem("marketflow_workflows", JSON.stringify(workflows));
    localStorage.setItem("marketflow_landingPages", JSON.stringify(landingPages));
    localStorage.setItem("marketflow_users", JSON.stringify(users));
    localStorage.setItem("marketflow_notifications", JSON.stringify(notifications));
}

/* -------------------- HELPER FUNCTIONS -------------------- */

const $ = selector => document.querySelector(selector);

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function formatDate(date) {
    if (!date) return "Not scheduled";

    return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}

function createId(items) {
    return items.length
        ? Math.max(...items.map(item => Number(item.id) || 0)) + 1
        : 1;
}

function statusClass(status) {
    return status.toLowerCase().replace(/\s+/g, "-");
}

function statusBadge(status) {
    return `<span class="status-badge ${statusClass(status)}">${escapeHTML(status)}</span>`;
}

function showNotification(message) {
    const toast = document.createElement("div");

    toast.className = "app-toast";
    toast.textContent = message;

    Object.assign(toast.style, {
        position: "fixed",
        right: "25px",
        bottom: "25px",
        background: "#222",
        color: "#fff",
        padding: "14px 20px",
        borderRadius: "10px",
        zIndex: "9999",
        boxShadow: "0 5px 20px rgba(0,0,0,.15)"
    });

    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), 2800);
}

function downloadCSV(filename, rows) {
    if (!rows.length) {
        showNotification("No data available to export.");
        return;
    }

    const csv = rows.map(row =>
        row.map(value =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
    ).join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    link.click();

    URL.revokeObjectURL(url);
}

/* -------------------- PAGE NAVIGATION -------------------- */

function openPage(pageId) {
    const target = document.getElementById(pageId);

    if (!target) return;

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active-page");
    });

    target.classList.add("active-page");

    document.querySelectorAll(".nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageId
        );
    });

    const activeButton = document.querySelector(
        `.nav-item[data-page="${pageId}"]`
    );

    const title = activeButton
        ? activeButton.innerText.trim()
        : pageId;

    $("#pageTitle").textContent = title;

    $("#sidebar").classList.remove("sidebar-open");

    if (pageId === "analytics") {
        setTimeout(renderAnalyticsChart, 100);
    }

    if (pageId === "dashboard") {
        setTimeout(renderCharts, 100);
    }
}

document.addEventListener("click", event => {
    const pageButton = event.target.closest("[data-page]");

    if (pageButton) {
        openPage(pageButton.dataset.page);
    }
});

/* -------------------- MODALS -------------------- */

function openModal(id) {
    const modal = document.getElementById(id);

    if (modal) {
        modal.classList.add("show");
    }
}

function closeModal(modal) {
    modal.classList.remove("show");
}

document.addEventListener("click", event => {
    const closeButton = event.target.closest("[data-close-modal]");

    if (closeButton) {
        const modal = closeButton.closest(".modal-overlay");
        if (modal) closeModal(modal);
    }

    if (event.target.classList.contains("modal-overlay")) {
        closeModal(event.target);
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.querySelectorAll(".modal-overlay.show").forEach(closeModal);
        $("#notificationPanel")?.classList.remove("show");
    }

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        document.querySelector(".search-box input")?.focus();
    }
});

/* -------------------- CAMPAIGNS -------------------- */

function renderCampaignTable() {
    const table = $("#campaignTable");
    const search = ($("#campaignSearch")?.value || "").toLowerCase();
    const filter = $("#campaignStatusFilter")?.value || "All";

    const filtered = campaigns.filter(campaign => {
        const matchesSearch =
            campaign.name.toLowerCase().includes(search) ||
            campaign.audience.toLowerCase().includes(search);

        const matchesStatus =
            filter === "All" || campaign.status === filter;

        return matchesSearch && matchesStatus;
    });

    table.innerHTML = filtered.length
        ? filtered.map(campaign => `
            <tr>
                <td>
                    <strong>${escapeHTML(campaign.name)}</strong>
                    <small>${escapeHTML(campaign.type)}</small>
                </td>
                <td>${escapeHTML(campaign.audience)}</td>
                <td>${statusBadge(campaign.status)}</td>
                <td>${campaign.openRate}%</td>
                <td>${formatDate(campaign.date)}</td>
                <td>
                    <button class="action-button" data-action="edit-campaign" data-id="${campaign.id}">Edit</button>
                    <button class="action-button" data-action="delete-campaign" data-id="${campaign.id}">Delete</button>
                </td>
            </tr>
        `).join("")
        : `<tr><td colspan="6">No campaigns found.</td></tr>`;

    $("#campaignTotal").textContent = campaigns.length;
    $("#campaignDraft").textContent = campaigns.filter(c => c.status === "Draft").length;
    $("#campaignScheduled").textContent = campaigns.filter(c => c.status === "Scheduled").length;
    $("#campaignCompleted").textContent = campaigns.filter(c => c.status === "Completed").length;
}

function renderRecentCampaigns() {
    const table = $("#recentCampaignTable");

    table.innerHTML = campaigns.slice(-5).reverse().map(campaign => `
        <tr>
            <td><strong>${escapeHTML(campaign.name)}</strong></td>
            <td>${escapeHTML(campaign.type)}</td>
            <td>${statusBadge(campaign.status)}</td>
            <td>${campaign.openRate}%</td>
            <td>${formatDate(campaign.date)}</td>
        </tr>
    `).join("");
}

function renderCampaignStats() {
    $("#totalCampaigns").textContent = campaigns.length;
    $("#totalSubscribers").textContent = subscribers.length.toLocaleString("en-IN");
}

$("#createCampaignBtn").addEventListener("click", () => {
    $("#campaignForm").reset();
    $("#campaignId").value = "";
    $("#campaignModalTitle").textContent = "Create Campaign";
    openModal("campaignModal");
});

$("#campaignForm").addEventListener("submit", event => {
    event.preventDefault();

    const id = $("#campaignId").value;

    const campaign = {
        id: id ? Number(id) : createId(campaigns),
        name: $("#campaignName").value.trim(),
        type: $("#campaignType").value,
        audience: $("#campaignAudience").value.trim(),
        status: $("#campaignStatus").value,
        date: $("#campaignDate").value,
        openRate: 0
    };

    if (id) {
        const old = campaigns.find(c => c.id === Number(id));
        campaign.openRate = old?.openRate || 0;

        campaigns = campaigns.map(c =>
            c.id === Number(id) ? campaign : c
        );

        showNotification("Campaign updated successfully.");
    } else {
        campaigns.push(campaign);
        showNotification("Campaign created successfully.");
    }

    saveData();
    refreshApp();
    closeModal($("#campaignModal"));
});

$("#campaignSearch").addEventListener("input", renderCampaignTable);
$("#campaignStatusFilter").addEventListener("change", renderCampaignTable);

/* -------------------- TEMPLATES -------------------- */

function renderTemplates() {
    $("#templateGrid").innerHTML = templates.length
        ? templates.map(template => `
            <div class="template-card">
                <div class="template-preview">
                    <i data-lucide="mail"></i>
                    <span>Email Template</span>
                </div>
                <div class="template-info">
                    <h3>${escapeHTML(template.name)}</h3>
                    <p>${escapeHTML(template.subject)}</p>
                    <div class="template-actions">
                        <button class="secondary-button" data-action="preview-template" data-id="${template.id}">Preview</button>
                        <button class="secondary-button" data-action="delete-template" data-id="${template.id}">Delete</button>
                    </div>
                </div>
            </div>
        `).join("")
        : "<p>No templates created yet.</p>";

    if (window.lucide) lucide.createIcons();
}

$("#createTemplateBtn").addEventListener("click", () => {
    $("#templateForm").reset();
    openModal("templateModal");
});

$("#templateForm").addEventListener("submit", event => {
    event.preventDefault();

    templates.push({
        id: createId(templates),
        name: $("#templateName").value.trim(),
        subject: $("#templateSubject").value.trim(),
        content: $("#templateContent").value.trim()
    });

    saveData();
    renderTemplates();
    closeModal($("#templateModal"));
    showNotification("Template created successfully.");
});

/* -------------------- SUBSCRIBERS -------------------- */

function renderSubscribers() {
    const search = ($("#subscriberSearch")?.value || "").toLowerCase();
    const segment = $("#subscriberSegmentFilter")?.value || "All";

    const filtered = subscribers.filter(subscriber => {
        const matchesSearch =
            subscriber.name.toLowerCase().includes(search) ||
            subscriber.email.toLowerCase().includes(search);

        return matchesSearch &&
            (segment === "All" || subscriber.segment === segment);
    });

    $("#subscriberTable").innerHTML = filtered.length
        ? filtered.map(subscriber => `
            <tr>
                <td><strong>${escapeHTML(subscriber.name)}</strong></td>
                <td>${escapeHTML(subscriber.email)}</td>
                <td>${escapeHTML(subscriber.segment)}</td>
                <td>${statusBadge(subscriber.status)}</td>
                <td>${formatDate(subscriber.date)}</td>
                <td>
                    <button class="action-button" data-action="edit-subscriber" data-id="${subscriber.id}">Edit</button>
                    <button class="action-button" data-action="delete-subscriber" data-id="${subscriber.id}">Delete</button>
                </td>
            </tr>
        `).join("")
        : `<tr><td colspan="6">No subscribers found.</td></tr>`;

    $("#subscriberTotal").textContent = subscribers.length;
    $("#subscriberActive").textContent = subscribers.filter(s => s.status === "Active").length;
    $("#subscriberInactive").textContent = subscribers.filter(s => s.status === "Inactive").length;
    $("#segmentTotal").textContent = new Set(subscribers.map(s => s.segment)).size;
}

$("#addSubscriberBtn").addEventListener("click", () => {
    $("#subscriberForm").reset();
    $("#subscriberId").value = "";
    $("#subscriberModalTitle").textContent = "Add Subscriber";
    openModal("subscriberModal");
});

$("#subscriberForm").addEventListener("submit", event => {
    event.preventDefault();

    const id = $("#subscriberId").value;

    const subscriber = {
        id: id ? Number(id) : createId(subscribers),
        name: $("#subscriberName").value.trim(),
        email: $("#subscriberEmail").value.trim(),
        segment: $("#subscriberSegment").value,
        status: $("#subscriberStatus").value,
        date: id
            ? subscribers.find(s => s.id === Number(id))?.date
            : new Date().toISOString().slice(0, 10)
    };

    if (id) {
        subscribers = subscribers.map(s =>
            s.id === Number(id) ? subscriber : s
        );
        showNotification("Subscriber updated.");
    } else {
        subscribers.push(subscriber);
        showNotification("Subscriber added.");
    }

    saveData();
    refreshApp();
    closeModal($("#subscriberModal"));
});

$("#subscriberSearch").addEventListener("input", renderSubscribers);
$("#subscriberSegmentFilter").addEventListener("change", renderSubscribers);

$("#exportSubscribersBtn").addEventListener("click", () => {
    downloadCSV("marketflow-subscribers.csv", [
        ["Name", "Email", "Segment", "Status", "Joined Date"],
        ...subscribers.map(s => [s.name, s.email, s.segment, s.status, s.date])
    ]);
});

$("#importSubscribersBtn").addEventListener("click", () => {
    $("#subscriberFile").click();
});

$("#subscriberFile").addEventListener("change", event => {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
        const lines = reader.result.split(/\r?\n/).filter(Boolean);
        let added = 0;

        lines.slice(1).forEach(line => {
            const values = line.split(",").map(v =>
                v.trim().replace(/^"|"$/g, "")
            );

            if (values.length >= 2 && values[1].includes("@")) {
                subscribers.push({
                    id: createId(subscribers),
                    name: values[0],
                    email: values[1],
                    segment: values[2] || "Leads",
                    status: "Active",
                    date: new Date().toISOString().slice(0, 10)
                });
                added++;
            }
        });

        saveData();
        refreshApp();
        showNotification(`${added} subscribers imported.`);
        event.target.value = "";
    };

    reader.readAsText(file);
});

/* -------------------- WORKFLOWS -------------------- */

function renderWorkflows() {
    $("#workflowGrid").innerHTML = workflows.length
        ? workflows.map(workflow => `
            <div class="workflow-card">
                <div class="workflow-card-top">
                    <div class="stat-icon red-icon">
                        <i data-lucide="workflow"></i>
                    </div>
                    ${statusBadge(workflow.status)}
                </div>
                <h3>${escapeHTML(workflow.name)}</h3>
                <p>${escapeHTML(workflow.type)}</p>
                <p><strong>Trigger:</strong> ${escapeHTML(workflow.trigger)}</p>
                <div class="template-actions">
                    <button class="secondary-button" data-action="toggle-workflow" data-id="${workflow.id}">
                        ${workflow.status === "Active" ? "Pause" : "Activate"}
                    </button>
                    <button class="secondary-button" data-action="delete-workflow" data-id="${workflow.id}">Delete</button>
                </div>
            </div>
        `).join("")
        : "<p>No workflows created yet.</p>";

    if (window.lucide) lucide.createIcons();
}

$("#createWorkflowBtn").addEventListener("click", () => {
    $("#workflowForm").reset();
    openModal("workflowModal");
});

$("#workflowForm").addEventListener("submit", event => {
    event.preventDefault();

    workflows.push({
        id: createId(workflows),
        name: $("#workflowName").value.trim(),
        type: $("#workflowType").value,
        trigger: $("#workflowTrigger").value,
        status: "Active"
    });

    saveData();
    renderWorkflows();
    closeModal($("#workflowModal"));
    showNotification("Workflow created.");
});

/* -------------------- LANDING PAGES -------------------- */

function renderLandingPages() {
    $("#landingGrid").innerHTML = landingPages.length
        ? landingPages.map(page => `
            <div class="landing-card">
                <div class="landing-preview">
                    <i data-lucide="panels-top-left"></i>
                    <span>LANDING PAGE</span>
                </div>
                <div class="landing-info">
                    <div class="workflow-card-top">
                        <h3>${escapeHTML(page.name)}</h3>
                        ${statusBadge(page.status)}
                    </div>
                    <p>${escapeHTML(page.description)}</p>
                    <small>Campaign: ${escapeHTML(page.campaign || "Not assigned")}</small>
                    <div class="template-actions">
                        <button class="secondary-button" data-action="toggle-landing" data-id="${page.id}">
                            ${page.status === "Published" ? "Unpublish" : "Publish"}
                        </button>
                        <button class="secondary-button" data-action="delete-landing" data-id="${page.id}">Delete</button>
                    </div>
                </div>
            </div>
        `).join("")
        : "<p>No landing pages created yet.</p>";

    if (window.lucide) lucide.createIcons();
}

$("#createLandingBtn").addEventListener("click", () => {
    $("#landingForm").reset();
    openModal("landingModal");
});

$("#landingForm").addEventListener("submit", event => {
    event.preventDefault();

    landingPages.push({
        id: createId(landingPages),
        name: $("#landingName").value.trim(),
        description: $("#landingDescription").value.trim(),
        campaign: $("#landingCampaign").value.trim(),
        status: "Draft"
    });

    saveData();
    renderLandingPages();
    closeModal($("#landingModal"));
    showNotification("Landing page created.");
});

/* -------------------- USER MANAGEMENT -------------------- */

function renderUsers() {
    $("#userTable").innerHTML = users.map(user => `
        <tr>
            <td><strong>${escapeHTML(user.name)}</strong></td>
            <td>${escapeHTML(user.email)}</td>
            <td>${escapeHTML(user.role)}</td>
            <td>${statusBadge(user.status)}</td>
            <td>
                <button class="action-button" data-action="delete-user" data-id="${user.id}">Delete</button>
            </td>
        </tr>
    `).join("");
}

$("#addUserBtn").addEventListener("click", () => {
    $("#userForm").reset();
    openModal("userModal");
});

$("#userForm").addEventListener("submit", event => {
    event.preventDefault();

    users.push({
        id: createId(users),
        name: $("#userName").value.trim(),
        email: $("#userEmail").value.trim(),
        role: $("#userRole").value,
        status: "Active"
    });

    saveData();
    renderUsers();
    closeModal($("#userModal"));
    showNotification("User added successfully.");
});

/* -------------------- PROFILE -------------------- */

const profile = loadData("profile", {
    name: "Admin User",
    email: "admin@marketflow.com"
});

function renderProfile() {
    $(".sidebar-profile strong").textContent = profile.name;
    $(".profile-avatar").textContent = profile.name.charAt(0).toUpperCase();
    $("#profileBtn").textContent = profile.name.charAt(0).toUpperCase();
}

function openProfileEditor() {
    $("#profileName").value = profile.name;
    $("#profileEmail").value = profile.email;
    openModal("profileModal");
}

$("#profileBtn").addEventListener("click", openProfileEditor);
$("#editProfileBtn").addEventListener("click", openProfileEditor);

$("#profileForm").addEventListener("submit", event => {
    event.preventDefault();

    profile.name = $("#profileName").value.trim();
    profile.email = $("#profileEmail").value.trim();

    localStorage.setItem("marketflow_profile", JSON.stringify(profile));

    renderProfile();
    closeModal($("#profileModal"));
    showNotification("Profile updated.");
});

/* -------------------- DASHBOARD CHARTS -------------------- */

function renderPerformanceChart() {
    const canvas = $("#performanceChart");

    if (!canvas || !window.Chart) return;

    if (performanceChart) performanceChart.destroy();

    const days = Number($("#performanceFilter").value || 7);

    const labels = days === 7
        ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
        : days === 30
            ? ["Week 1", "Week 2", "Week 3", "Week 4"]
            : ["Month 1", "Month 2", "Month 3"];

    const openData = days === 7
        ? [32, 39, 35, 48, 42, 55, 51]
        : days === 30
            ? [35, 42, 46, 51]
            : [30, 38, 44];

    const clickData = days === 7
        ? [18, 24, 21, 30, 27, 34, 31]
        : days === 30
            ? [17, 22, 26, 30]
            : [14, 21, 27];

    performanceChart = new Chart(canvas, {
        type: "line",
        data: {
            labels,
            datasets: [
                {
                    label: "Open Rate",
                    data: openData,
                    borderColor: "#DC2626",
                    backgroundColor: "rgba(220,38,38,0.10)",
                    fill: true,
                    tension: 0.4,
                    borderWidth: 3
                },
                {
                    label: "Click Rate",
                    data: clickData,
                    borderColor: "#F59E0B",
                    backgroundColor: "rgba(245,158,11,0.08)",
                    fill: true,
                    tension: 0.4,
                    borderWidth: 3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: "top" }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 60,
                    ticks: { callback: value => value + "%" }
                }
            }
        }
    });
}

function renderStatusChart() {
    const canvas = $("#statusChart");

    if (!canvas || !window.Chart) return;

    if (statusChart) statusChart.destroy();

    const statuses = ["Draft", "Scheduled", "In Progress", "Completed", "Cancelled"];

    const values = statuses.map(status =>
        campaigns.filter(c => c.status === status).length
    );

    statusChart = new Chart(canvas, {
        type: "doughnut",
        data: {
            labels: statuses,
            datasets: [{
                data: values,
                backgroundColor: [
                    "#F59E0B",
                    "#3B82F6",
                    "#DC2626",
                    "#16A34A",
                    "#9CA3AF"
                ],
                borderWidth: 2,
                borderColor: "#FFFFFF"
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "65%",
            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });
}

function renderCharts() {
    renderPerformanceChart();
    renderStatusChart();
}

$("#performanceFilter").addEventListener("change", renderPerformanceChart);

/* -------------------- ANALYTICS CHART -------------------- */

function renderAnalyticsChart() {
    const canvas = $("#analyticsChart");

    if (!canvas || !window.Chart) return;

    if (analyticsChart) analyticsChart.destroy();

    analyticsChart = new Chart(canvas, {
        type: "bar",
        data: {
            labels: campaigns.map(c => c.name),
            datasets: [
                {
                    label: "Open Rate (%)",
                    data: campaigns.map(c => c.openRate),
                    backgroundColor: "#DC2626",
                    borderRadius: 6
                },
                {
                    label: "Click Rate (%)",
                    data: campaigns.map(c => c.openRate ? c.openRate * 0.42 : 0),
                    backgroundColor: "#F59E0B",
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: "top" }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

/* -------------------- REPORTS -------------------- */

function renderReports() {
    $("#reportCampaigns").textContent = campaigns.length;
    $("#reportSubscribers").textContent = subscribers.length.toLocaleString("en-IN");

    $("#reportSummary").innerHTML = `
        <div class="report-item">
            <strong>Total Campaigns</strong>
            <span>${campaigns.length}</span>
        </div>
        <div class="report-item">
            <strong>Completed Campaigns</strong>
            <span>${campaigns.filter(c => c.status === "Completed").length}</span>
        </div>
        <div class="report-item">
            <strong>Active Subscribers</strong>
            <span>${subscribers.filter(s => s.status === "Active").length}</span>
        </div>
        <div class="report-item">
            <strong>Available Templates</strong>
            <span>${templates.length}</span>
        </div>
        <div class="report-item">
            <strong>Active Workflows</strong>
            <span>${workflows.filter(w => w.status === "Active").length}</span>
        </div>
    `;
}

$("#exportReportBtn").addEventListener("click", () => {
    downloadCSV("marketflow-report.csv", [
        ["Metric", "Value"],
        ["Total Campaigns", campaigns.length],
        ["Total Subscribers", subscribers.length],
        ["Completed Campaigns", campaigns.filter(c => c.status === "Completed").length],
        ["Active Subscribers", subscribers.filter(s => s.status === "Active").length],
        ["Templates", templates.length],
        ["Active Workflows", workflows.filter(w => w.status === "Active").length]
    ]);
});

/* -------------------- NOTIFICATIONS -------------------- */

function renderNotifications() {
    $("#notificationList").innerHTML = notifications.length
        ? notifications.map(notification => `
            <div class="notification-item ${notification.read ? "read" : ""}">
                <strong>${escapeHTML(notification.title)}</strong>
                <p>${escapeHTML(notification.message)}</p>
            </div>
        `).join("")
        : "<p>No notifications available.</p>";
}

$("#notificationBtn").addEventListener("click", () => {
    $("#notificationPanel").classList.toggle("show");
    renderNotifications();
});

$("#markReadBtn").addEventListener("click", () => {
    notifications.forEach(notification => notification.read = true);
    saveData();
    renderNotifications();
    showNotification("All notifications marked as read.");
});

/* -------------------- DARK MODE -------------------- */

const darkModeToggle = $("#darkModeToggle");

function applyDarkMode(enabled) {
    document.body.classList.toggle("dark-mode", enabled);
    darkModeToggle.checked = enabled;
    localStorage.setItem("marketflow_darkMode", enabled);
}

darkModeToggle.addEventListener("change", () => {
    applyDarkMode(darkModeToggle.checked);
});

/* -------------------- MOBILE SIDEBAR -------------------- */

$("#menuToggle").addEventListener("click", () => {
    $("#sidebar").classList.toggle("sidebar-open");
});

/* -------------------- SEARCH -------------------- */

$(".search-box input").addEventListener("input", event => {
    const query = event.target.value.toLowerCase().trim();

    if (!query) return;

    const campaignMatch = campaigns.find(c =>
        c.name.toLowerCase().includes(query)
    );

    const subscriberMatch = subscribers.find(s =>
        s.name.toLowerCase().includes(query) ||
        s.email.toLowerCase().includes(query)
    );

    if (campaignMatch) {
        openPage("campaigns");
        $("#campaignSearch").value = query;
        renderCampaignTable();
    } else if (subscriberMatch) {
        openPage("subscribers");
        $("#subscriberSearch").value = query;
        renderSubscribers();
    }
});

/* -------------------- ACTION BUTTONS -------------------- */

document.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "edit-campaign") {
        const campaign = campaigns.find(c => c.id === id);
        if (!campaign) return;

        $("#campaignId").value = campaign.id;
        $("#campaignName").value = campaign.name;
        $("#campaignType").value = campaign.type;
        $("#campaignAudience").value = campaign.audience;
        $("#campaignStatus").value = campaign.status;
        $("#campaignDate").value = campaign.date;
        $("#campaignModalTitle").textContent = "Edit Campaign";

        openModal("campaignModal");
    }

    if (action === "delete-campaign") {
        if (!confirm("Delete this campaign?")) return;

        campaigns = campaigns.filter(c => c.id !== id);
        saveData();
        refreshApp();
        showNotification("Campaign deleted.");
    }

    if (action === "delete-template") {
        if (!confirm("Delete this template?")) return;

        templates = templates.filter(t => t.id !== id);
        saveData();
        renderTemplates();
        showNotification("Template deleted.");
    }

    if (action === "preview-template") {
        const template = templates.find(t => t.id === id);
        if (!template) return;

        alert(
            "Subject: " + template.subject +
            "\n\n" + template.content
        );
    }

    if (action === "edit-subscriber") {
        const subscriber = subscribers.find(s => s.id === id);
        if (!subscriber) return;

        $("#subscriberId").value = subscriber.id;
        $("#subscriberName").value = subscriber.name;
        $("#subscriberEmail").value = subscriber.email;
        $("#subscriberSegment").value = subscriber.segment;
        $("#subscriberStatus").value = subscriber.status;
        $("#subscriberModalTitle").textContent = "Edit Subscriber";

        openModal("subscriberModal");
    }

    if (action === "delete-subscriber") {
        if (!confirm("Delete this subscriber?")) return;

        subscribers = subscribers.filter(s => s.id !== id);
        saveData();
        refreshApp();
        showNotification("Subscriber deleted.");
    }

    if (action === "toggle-workflow") {
        const workflow = workflows.find(w => w.id === id);
        if (!workflow) return;

        workflow.status = workflow.status === "Active" ? "Paused" : "Active";

        saveData();
        renderWorkflows();
        showNotification("Workflow status updated.");
    }

    if (action === "delete-workflow") {
        if (!confirm("Delete this workflow?")) return;

        workflows = workflows.filter(w => w.id !== id);
        saveData();
        renderWorkflows();
        showNotification("Workflow deleted.");
    }

    if (action === "toggle-landing") {
        const page = landingPages.find(p => p.id === id);
        if (!page) return;

        page.status = page.status === "Published" ? "Draft" : "Published";

        saveData();
        renderLandingPages();
        showNotification("Landing page status updated.");
    }

    if (action === "delete-landing") {
        if (!confirm("Delete this landing page?")) return;

        landingPages = landingPages.filter(p => p.id !== id);
        saveData();
        renderLandingPages();
        showNotification("Landing page deleted.");
    }

    if (action === "delete-user") {
        if (!confirm("Delete this user?")) return;

        users = users.filter(u => u.id !== id);
        saveData();
        renderUsers();
        showNotification("User deleted.");
    }
});

/* -------------------- REFRESH ALL SECTIONS -------------------- */

function refreshApp() {
    renderCampaignTable();
    renderRecentCampaigns();
    renderCampaignStats();
    renderSubscribers();
    renderTemplates();
    renderWorkflows();
    renderLandingPages();
    renderUsers();
    renderReports();
    renderNotifications();
    renderProfile();

    if (performanceChart || statusChart) {
        renderCharts();
    }
}

/* -------------------- INITIALIZE APPLICATION -------------------- */

function initializeApp() {
    refreshApp();

    const darkMode = localStorage.getItem("marketflow_darkMode") === "true";
    applyDarkMode(darkMode);

    if (window.lucide) {
        lucide.createIcons();
    }

    setTimeout(renderCharts, 300);

    console.log("MarketFlow initialized successfully.");
}

document.addEventListener("DOMContentLoaded", initializeApp);
