// Barcode lookup on Open Food Facts.
// Returns { name } when found, { error } otherwise.
export async function lookupBarcode(barcode) {
  const url = `https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(
    barcode.trim()
  )}.json?fields=product_name`;
  try {
    const res = await fetch(url);
    // Open Food Facts answers 404 with { status: 0 } for unknown products.
    if (res.status === 404) return { error: 'Product not found' };
    if (!res.ok) return { error: 'No connection, try again' };
    const data = await res.json();
    const name = data?.product?.product_name?.trim();
    if (data.status === 0 || !name) return { error: 'Product not found' };
    return { name };
  } catch (e) {
    // fetch throws when there is no internet or the request fails.
    return { error: 'No connection, try again' };
  }
}
