const fs =
require("fs");

const extracted =
JSON.parse(

fs.readFileSync(
"./outputs/dashboard-ui.json",
"utf8"
)

);

const rules =
JSON.parse(

fs.readFileSync(
"./outputs/dashboard-rules.json",
"utf8"
)

);

const actual =
extracted
.map(
x=>
(x.actual_text_content||"")
.toLowerCase()
.trim()
);

function exists(rule){

return actual.some(
item=>

item.includes(
rule
.toLowerCase()
)

);

}

const report = [];

rules.required_components
.forEach(
(rule)=>{

const found =
exists(rule);

report.push({

page_url:
"/dashboard/my-applications",

expected_text_content:
rule,

guideline_reference:
"Section 4",

discrepancy_flag:
!found,

discrepancy_reason:

found

?

null

:

`Missing component → ${rule}`

});

}

);

rules.optional_components
.forEach(
(rule)=>{

report.push({

page_url:
"/dashboard/my-applications",

expected_text_content:
rule,

guideline_reference:
"Section 4",

discrepancy_flag:
!exists(rule),

discrepancy_reason:
"Optional"

});

}

);

fs.writeFileSync(

"./outputs/dashboard-discrepancy-report.json",

JSON.stringify(
report,
null,
2
)

);

const missing =
report.filter(
x=>
x.discrepancy_flag
);

console.log(
`Checked ${report.length}`
);

console.log(
`Issues found ${missing.length}`
);

console.log(
"dashboard-discrepancy-report.json generated"
);