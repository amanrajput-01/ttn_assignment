const { test, expect } = require('@playwright/test');

test.describe('API Cart lifecycle', ()=>{
  test('API-003 Create cart and add product', async ({ request, baseURL })=>{
    const products = await request.get(`${baseURL}/products`);
    expect(products.status()).toBe(200);
    const list = await products.json();
    const first = (Array.isArray(list) && list[0]) || list.data && list.data[0];
    if (!first) test.skip(true, 'No products returned');
    const createCart = await request.post(`${baseURL}/cart`, { data: { items: [{ product_id: first.id || first._id, quantity: 1 }] } });
    expect([200,201]).toContain(createCart.status());
    const body = await createCart.json();
    expect(body.cart_id || body.id || body.data?.cart_id).toBeTruthy();
  });
});
