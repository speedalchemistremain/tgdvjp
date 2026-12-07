// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export default defineEventHandler(() => proxyImpit(POLYMARKET_BASE_URL, "/api/tags/filteredBySlug", { tag: "all", status: "active" }));
