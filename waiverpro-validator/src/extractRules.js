const fs = require("fs");

const text =
fs.readFileSync(
"./outputs/pdfText.txt",
"utf8"
);

const rules = {
  strict_ui_labels:
    text.includes(
      "screen, label, and button"
    ),

  strict_buttons:
    text.includes(
      "button"
    ),

  ignore_dynamic_content:
    text.includes(
      "records on your screen will differ"
    ),

  compare_visible_ui:true
};

fs.writeFileSync(
"./outputs/guidelines.json",
JSON.stringify(
rules,
null,
2
)
);

console.log(
"Rules extracted successfully"
);

console.log(rules);