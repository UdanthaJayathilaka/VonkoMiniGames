/* Vonko Mini Games - when the home page is refreshed, show the intro again */
const nav=performance.getEntriesByType("navigation")[0];
if(nav&&nav.type==="reload")location.replace("index.html");
