const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name);
for (let index = 0; index < data.length; index++) {
  const byte = data[index];
  if ((byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122)) {
    data[index] = byte ^ 32;
  }
}
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", data);
