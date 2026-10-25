# Activate embedded Google Maps directions

## Status

The UI and routing integration are prepared. **You must supply your own valid Maps Embed API key before in-page Google directions can work.** No usable key is included. Until then, the original Google Maps links keep working.

This feature uses the **Maps Embed API**, not the Routes API or Maps JavaScript API. Google's current documentation lists Maps Embed requests as free with unlimited usage. Its setup still requires a Google Cloud billing account and API key. Other Google Cloud products have their own pricing; enabling those products is not required for this implementation.

## Setup in your Google account

1. Follow Google's [Maps Embed API quickstart](https://developers.google.com/maps/documentation/embed/quickstart) to create or select your own Cloud project, set up the required billing account, and enable **Maps Embed API**.
2. Create a browser API key in that project's Credentials page.
3. Restrict the key to **Websites / HTTP referrers**. For the current local server, allow `http://localhost:8001/*`. Add your eventual hosting website's exact origin when you publish. If you also test with 127.0.0.1, add that actual local origin separately.
4. Under API restrictions, restrict this key to **Maps Embed API**.
5. In VS Code, open `scc-language-access/app-config.js`. Replace the empty string with your own key:

```javascript
window.AppConfig = Object.freeze({
  googleMapsEmbedKey: "YOUR_OWN_MAPS_EMBED_KEY"
});
```

Do not literally use the placeholder above. The value belongs in your local file; you do not need to paste it into chat. This is a browser key, so it is visible to people loading the site; website/API restrictions are what limit its use. Save the file and refresh with **Ctrl+F5**. Future complete-package updates should preserve your configured value.

## Try a route

1. Open a resource with a public mapped address and click **Get directions** or its transit link.
2. The in-page window opens. Public transit is selected initially; walking, driving and cycling are also available.
3. If no starting point has been set, type an address, station or neighborhood in your language and click **Update directions**.
4. The Google iframe requests that route using the original published destination address, including its suite, and the selected interface language. Google may use fallback map labels where that language is unavailable; route availability and schedules come from Google.
5. **Open Google Maps** remains available if you prefer its full site or the embedded route does not load. Closing the window unloads the iframe and returns focus to the link you clicked.

The app does not save starting points to a server or local storage. The Google iframe receives the origin and public destination after the user asks to view directions. With no origin, the window waits for one and does not load a Google iframe. Browser navigation to an external Google Maps link also shares the requested route with Google. These behaviors are explained in all 14 interfaces.

If Google shows a key/referrer error, confirm the API is enabled, the billing setup is complete and your actual localhost/hosting origin matches the key's website restrictions. The fallback Google Maps link does not require this key. A native-dialog fallback also preserves those links on browsers without dialog support.

## Verification limits

The integration was checked with a deliberately nonfunctional test key and a DOM/Leaflet harness: all 14 interface-language mappings, four travel modes, native origin text, original destinations, blank-key behavior, close/focus behavior and external fallbacks. **No live Google API request, key authorization, routing availability, transit schedule, or rendered iframe was verified.** Perform the route check above after configuring your own key.

Official references checked 2026-10-24:

- [Embed modes and parameters](https://developers.google.com/maps/documentation/embed/embedding-map)
- [Setup and billing prerequisite](https://developers.google.com/maps/documentation/embed/quickstart)
- [Embed usage and pricing](https://developers.google.com/maps/documentation/embed/usage-and-billing)
- [Google Maps supported language codes](https://developers.google.com/maps/faq#languagesupport)

The implementation uses `zh-CN` for Simplified Chinese, `zh-TW` for Traditional Chinese, `fil` for Filipino and the existing codes for the other interfaces. The iframe sends the website origin using `strict-origin-when-cross-origin` so website key restrictions can be checked without sending the full page path.
