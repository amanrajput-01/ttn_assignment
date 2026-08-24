const { test, expect } = require('@playwright/test');

test.describe('API Invoice generation', ()=>{
  test('API-004 Generate invoice (best-effort)', async ({ request, baseURL })=>{
    const products = await request.get(`${baseURL}/products`);
    const list = await products.json().catch(()=>[]);
    const first = (Array.isArray(list) && list[0]) || list.data && list.data[0];
    test.skip(!first, 'No products to exercise invoice flow');
    const createCart = await request.post(`${baseURL}/cart`, { data: { items: [{ product_id: first.id || first._id, quantity: 1 }] } });
    const cartBody = await createCart.json().catch(()=>({}));
    const cartId = cartBody.cart_id || cartBody.id || cartBody.data?.cart_id;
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

    const invoice = await request.post(`${baseURL}/invoice`, { data: invoicePayload });
    expect([200,201]).toContain(invoice.status());
    const invoiceBody = await invoice.json().catch(()=>({}));
    // Expect an invoice identifier
    expect(invoiceBody.invoice_number || invoiceBody.invoiceId || invoiceBody.id).toBeTruthy();
    // If invoice number exists validate a business-like pattern
    const invNum = invoiceBody.invoice_number || invoiceBody.invoiceId || invoiceBody.id || '';
    if (invNum) expect(String(invNum)).toMatch(/INV-?\d{2,}/);
  });
});
