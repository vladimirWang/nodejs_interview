import { createServer } from "http";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = createServer((req, res) => {
  const url = req.url;
  if (url === "/downloadSync") {
    const fileName = 'test.sh'
    const filePath = path.join(__dirname, fileName);
    const data = fs.readFileSync(filePath);

    res.writeHead(200, {
      "Content-Type": "application/octet-stream",
      "content-disposition": `attachment; filename="${fileName}"`,
    });
    res.end(data);
    // res.end("download sync" + "filePath");

    return;
  } else if (url === "/downloadAsync") {
    const fileName = "test123.sh";
    const filePath2 = path.join(__dirname, fileName);
    const existed = fs.existsSync(filePath2)
    console.log("existed2: ", existed)
    fs.readFile(filePath2, (err, data) => {
      if (err) {
        console.log("error occur: ", err.message)
        res.writeHead(500);
        res.end("file not found");
        return;
      }
      res.writeHead(200, {
        "Content-Type": "application/octet-stream",
        "content-disposition": `attachment; filename="${fileName}"`,
      });
      res.end(data);
      return;
    });
    return;
  }
  console.log("pass");
  res.write("hello");
  res.end();
});

server.listen(5050);
