const fs = require("fs");
const pdf = require("pdf-parse");

async function parsePDF() {
  try {
    const buffer =
      fs.readFileSync(
         "./data/WaiverPro-User-Guidelines.pdf"
      );

    const result =
      await pdf(buffer);

    fs.writeFileSync(
      "./outputs/pdfText.txt",
      result.text
    );

    console.log(
      "PDF parsed successfully"
    );

  } catch (error) {
    console.error(error);
  }
}

parsePDF();