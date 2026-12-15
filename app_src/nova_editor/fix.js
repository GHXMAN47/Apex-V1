const fs = require('fs');
const dir = 'assets/i18n/';
const files = fs.readdirSync(dir);

files.forEach(file => {
  if (file.endsWith('.json')) {
    const filePath = dir + file;
    const content = fs.readFileSync(filePath, 'utf8');
    const json = JSON.parse(content);
    
    for (let key in json) {
      if (typeof json[key] === 'string') {
        let val = json[key];
        val = val.replace(/NovaVision/g, "Apex Motion");
        val = val.replace(/Nova Editor/g, "Apex Motion");
        json[key] = val;
      }
    }
    fs.writeFileSync(filePath, JSON.stringify(json, null, 2));
  }
});
