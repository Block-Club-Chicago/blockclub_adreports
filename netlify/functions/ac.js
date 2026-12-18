// Proxies ActiveCampaign API v3 GET requests for the ad reports tool.
// Credentials come from Netlify environment variables, not from this file:
//   AC_API_KEY  (required, mark as secret, Functions scope)
//   AC_API_URL  (optional, defaults to Block Club's account URL)
const AC_KEY = process.env.AC_API_KEY;
const AC_URL = (process.env.AC_API_URL || 'https://blockclubchi.api-us1.com').replace(/\/+$/, '');

const HEADERS = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };

exports.handler = async function(event) {
  if (!AC_KEY) {
    return { statusCode: 500, headers: HEADERS, body: JSON.stringify({ error: 'AC_API_KEY is not set in Netlify environment variables.' }) };
  }
  const path = (event.queryStringParameters || {}).path;
  if (!path) {
    return { statusCode: 400, headers: HEADERS, body: JSON.stringify({ error: 'Missing path' }) };
  }
  try {
    const res = await fetch(AC_URL + '/api/3/' + path, {
      headers: { 'Api-Token': AC_KEY, 'Accept': 'application/json' }
    });
    const text = await res.text();
    return { statusCode: res.status, headers: HEADERS, body: text };
  } catch (e) {
    return { statusCode: 500, headers: HEADERS, body: JSON.stringify({ error: e.message }) };
  }
};
