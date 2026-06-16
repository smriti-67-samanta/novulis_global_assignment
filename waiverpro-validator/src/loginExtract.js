const { chromium } = require("playwright");
const fs = require("fs");

function clean(text) {
  return (text || "")
    .replace(/\s+/g, " ")
    .replace(/[0-9]+$/, "")
    .trim();
}

async function run() {
  const browser =
    await chromium.launch({
      headless: false
    });

  const page =
    await browser.newPage();

  try {

    console.log("Opening login page...");

    await page.goto(
      "https://white-cliff-0bca3ed00.1.azurestaticapps.net/login"
    );

    await page.waitForLoadState(
      "networkidle"
    );

    console.log("Entering credentials...");

    await page
      .getByPlaceholder(
        "m@example.com"
      )
      .fill(
        "admin@gmail.com"
      );

    await page
      .locator(
        'input[type="password"]'
      )
      .fill(
        "password"
      );

    console.log("Submitting login...");

    await page
      .getByRole(
        "button",
        {
          name: "Login"
        }
      )
      .click();

    await page.waitForLoadState(
      "networkidle"
    );

    await page.waitForTimeout(
      3000
    );

    console.log(
      "Logged in →",
      page.url()
    );

    await page.screenshot({
      path:
      "./outputs/dashboard.png",

      fullPage: true
    });

    const components =
      await page.evaluate(() => {

        function cleanText(text) {

          return (text || "")
            .replace(/\s+/g, " ")
            .replace(/[0-9]+$/, "")
            .trim();

        }

        return Array
          .from(
            document.querySelectorAll(
              "button,input,a,h1,h2,h3,p"
            )
          )
          .map(el => ({

            page_url:
              window.location.pathname,

            component_type:
              el.tagName,

            component_selector:
              el.tagName.toLowerCase(),

            actual_text_content:

              cleanText(

                el.innerText ||

                el.placeholder ||

                el.getAttribute(
                  "aria-label"
                ) ||

                ""

              ),

            retrieved_at:
              new Date()
              .toISOString()

          }))
          .filter(
            x =>
              x.actual_text_content
          );

      });

    fs.writeFileSync(
      "./outputs/dashboard-ui.json",

      JSON.stringify(
        components,
        null,
        2
      )
    );

    console.log(
      `Extracted ${components.length} elements`
    );

    console.log(
      "dashboard-ui.json created"
    );

  } catch (error) {

    console.log(
      "Extraction failed"
    );

    console.error(
      error
    );

  } finally {

    await browser.close();

  }
}

run();