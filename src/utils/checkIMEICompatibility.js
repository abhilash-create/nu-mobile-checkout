/**
 * checkIMEICompatibility – mock IMEI device-compatibility checker.
 *
 * Production: replace with a real API call to the carrier's device
 * compatibility endpoint.
 *
 * IMEI format: exactly 15 numeric digits.
 *
 * Compatible IMEIs for demo / testing:
 *   354901083549011  – iPhone 15 Pro (demo)
 *   990000862471854  – Samsung Galaxy S24 (demo)
 *   123456789012345  – Google Pixel 8 (demo)
 */

const COMPATIBLE_IMEIS = new Set([
  '354901083549011',
  '990000862471854',
  '123456789012345',
]);

/**
 * @param  {string} imei  15-digit IMEI string (numeric characters only)
 * @returns {Promise<{ compatible: boolean }>}
 */
export async function checkIMEICompatibility(imei) {
  // Simulate carrier API latency
  await new Promise((resolve) => setTimeout(resolve, 900));
  return { compatible: COMPATIBLE_IMEIS.has(imei.trim()) };
}
