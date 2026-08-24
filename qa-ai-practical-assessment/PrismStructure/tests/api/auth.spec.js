const { test, expect } = require('@playwright/test');
const { uniqueEmail } = require('../../utils/apiHelpers');

test.describe('API Authentication', ()=>{
  test('API-001 Register and obtain token', async ({ request, baseURL })=>{
    const email = uniqueEmail('api');
    const password = 'Password123!';
    const register = await request.post(`${baseURL}/api/register`, { data: { email, password } });
    expect([200,201]).toContain(register.status());
    const login = await request.post(`${baseURL}/api/login`, { data: { email, password } });
    expect([200,201]).toContain(login.status());
    const body = await login.json();
    expect(body).toHaveProperty('token');
  });
});
