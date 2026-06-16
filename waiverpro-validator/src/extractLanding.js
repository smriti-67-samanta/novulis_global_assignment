const { chromium } =
require("playwright");

const fs =
require("fs");

async function extract() {

const browser =
await chromium.launch({
headless:false
});

const page =
await browser.newPage();

await page.goto(
"https://white-cliff-0bca3ed00.1.azurestaticapps.net/"
);

await page.waitForLoadState(
"networkidle"
);

await page.screenshot({
path:
"./outputs/landing.png",

fullPage:true
});

const components =
await page.evaluate(()=>{

function collect(selector,type){

return Array
.from(
document.querySelectorAll(
selector
)
)
.map(el=>({

component_type:type,

component_selector:
selector,

actual_text_content:
el.innerText ||
el.placeholder ||
"",


page_url:
window.location.pathname

}));

}

return [

...collect(
"h1,h2,h3",
"heading"
),

...collect(
"button",
"button"
),

...collect(
"input",
"input"
),

...collect(
"a",
"link"
)

];

});

fs.writeFileSync(

"./outputs/ui-state.json",

JSON.stringify(
components,
null,
2
)

);

await browser.close();

console.log(
"UI extraction complete"
);

}

extract();