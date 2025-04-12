/**
 * Cloudflare Worker for country-specific Impressum page display
 * Shows Impressum link only to visitors from Germany, Austria, Switzerland,
 * and other European countries where it's legally required.
 */

// Countries that require Impressum
const IMPRESSUM_REQUIRED_COUNTRIES = [
  'DE', // Germany
  'AT', // Austria
  'CH', // Switzerland
  'LU', // Luxembourg
  'LI', // Liechtenstein
  'BE'  // Belgium
];

// European countries that might have similar requirements
const EUROPEAN_COUNTRIES = [
  'NL', 'DK', 'SE', 'NO', 'FI', 'IS', 'ES', 'PT', 'IT', 'FR', 
  'PL', 'CZ', 'SK', 'HU', 'SI', 'HR', 'RO', 'BG', 'GR'
];

addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request));
});

async function handleRequest(request) {
  // Get the original response
  const response = await fetch(request);
  
  // Get country from Cloudflare
  const country = request.headers.get('CF-IPCountry') || '';
  
  // Only modify the home page
  const url = new URL(request.url);
  if (url.pathname !== '/' && !url.pathname.endsWith('/index.html')) {
    return response;
  }
  
  // Clone the response
  const originalResponse = await response.text();
  
  // Process based on country
  let newResponse;
  
  if (IMPRESSUM_REQUIRED_COUNTRIES.includes(country)) {
    // Show impressum for required countries
    newResponse = originalResponse;
  } else if (EUROPEAN_COUNTRIES.includes(country)) {
    // Possibly show for European countries as a precaution
    newResponse = originalResponse;
  } else {
    // Remove impressum link for other countries
    newResponse = originalResponse.replace(
      /<a href="impressum\/" title="Impressum">Impressum<\/a> - /g, 
      ''
    );
  }
  
  // Return modified response
  return new Response(newResponse, {
    headers: response.headers,
    status: response.status,
    statusText: response.statusText
  });
}