const { test, expect } = require('@playwright/test');

test.describe('API Cart lifecycle', ()=>{
  test('API-003 Create cart and add product', async ({ request, baseURL })=>{
    // This test assumes an authenticated user; if auth is required adjust accordingly
    const products = await request.get(`${baseURL}/api/products`);
    expect(products.status()).toBe(200);
    const list = await products.json();
    const first = list && list[0];
    if (!first) test.skip(true, 'No products returned');
    const createCart = await request.post(`${baseURL}/api/cart`, { data: { items: [{ product_id: first.id, quantity: 1 }] } });
    expect([200,201]).toContain(createCart.status());
    const body = await createCart.json();
    expect(body).toHaveProperty('cart_id');
  });
});
