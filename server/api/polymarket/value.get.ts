// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export default defineEventHandler(async (event) => {
  return await proxyUpstream(DATA_API_BASE_URL, "/v2/value", { user: requireAddress(getQuery(event).user) });
});
