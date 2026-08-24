const crypto = require('crypto');

function uniqueEmail(prefix = 'testuser') {
  return `${prefix}+${Date.now()}@example.com`;
}

async function apiRegister(request, baseURL, email, password) {
  const res = await request.post(`${baseURL}/api/register`, {
    data: { email, password }
  });
  return res;
}

async function apiLogin(request, baseURL, email, password) {
  const res = await request.post(`${baseURL}/api/login`, {
    data: { email, password }
  });
  const body = await res.json().catch(()=>({}));
  return body.token || body.accessToken || null;
}

module.exports = { uniqueEmail, apiRegister, apiLogin };
