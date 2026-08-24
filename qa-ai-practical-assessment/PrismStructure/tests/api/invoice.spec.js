const { test, expect } = require('@playwright/test');

test.describe('API Invoice generation', ()=>{
  test('API-004 Generate invoice (best-effort)', async ({ request, baseURL })=>{
    // Best-effort example; adapt to real auth/cart flow when integrating
    const products = await request.get(`${baseURL}/api/products`);
    const list = await products.json().catch(()=>[]);
    const first = list && list[0];
    test.skip(!first, 'No products to exercise invoice flow');
    // Create cart
    const createCart = await request.post(`${baseURL}/api/cart`, { data: { items: [{ product_id: first.id, quantity: 1 }] } });
    const cartBody = await createCart.json().catch(()=>({}));
    const cartId = cartBody.cart_id || cartBody.id;
    if (!cartId) test.skip(true, 'API did not return cart id');

    const invoicePayload = {
      billing_street: 'Zoey Shore',
      billing_city: 'Hesselbury',
      billing_state: 'Florida',
      billing_country: 'TG',
      billing_postal_code: '1234AA',
      payment_method: 'cash-on-delivery',
      cart_id: cartId,
      payment_details: {}
    };

    const invoice = await request.post(`${baseURL}/api/invoice`, { data: invoicePayload });
    expect([200,201]).toContain(invoice.status());
  });
});
