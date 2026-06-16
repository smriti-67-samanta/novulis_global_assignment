const fs =
require("fs");

const actual =
JSON.parse(

fs.readFileSync(
"./outputs/ui-state.json",
"utf8"
)

);

const expected =
JSON.parse(

fs.readFileSync(
"./outputs/expected-landing.json",
"utf8"
)

);

const actualTexts =
actual.map(
x=>
(x.actual_text_content||"")
.replace(/\n/g," ")
.trim()
);

const report =
expected.expected.map(
(rule)=>{

const found =
actualTexts.some(
t=>
t.includes(rule)
);

return {

expected_text_content:
rule,

discrepancy_flag:
!found,

discrepancy_reason:
found
?
null
:
"Element not found"

};

}

);

fs.writeFileSync(

"./outputs/discrepancy-report.json",

JSON.stringify(
report,
null,
2
)

);

console.log(
"Comparison complete"
);