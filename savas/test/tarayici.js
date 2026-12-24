// Playwright: npm i -D playwright && npx playwright install chromium (ya da genel kurulum)
let pw;try{pw=require('playwright')}catch{try{pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}catch{console.log('Playwright yok, tarayıcı testleri ÇALIŞMADI. Kur: npm i --no-save playwright && npx playwright install chromium');process.exit(2)}}
module.exports=pw;
