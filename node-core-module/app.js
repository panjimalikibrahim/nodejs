// Core Module
// File system
const fs = require('fs');

// menuliskan string ke file (syschronous)
// try {
//     fs.writeFileSync('text', 'hello world secara synchronous');
// }catch(e) {
//     console.log(e);
// }


// menuliskan string ke file (asynchronous)
// fs.writeFile('data/test.txt', 'hello world secara synchronous', (e) => {
//     console.log(e);
// });


// membaca isi file (synchronous)
// const data = fs.readFileSync('data/test.txt');
// console.log(data.toString());


// membaca isi file (asynchronous)
// fs.readFileSync('data/test.txt', 'utf-8', (err, data) => {
//     if (err) throw err;
//     console.log(data);
// });


// Readline
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question('masukan nama anda : ', (nama) => {
    rl.question('masukan no HP anda : ', (noHP) => {
        const contact = { nama, noHP};
        const file = fs.readFileSync('data/contacts.json', 'utf-8');
        const contacts = JSON.parse(file);
        
        contacts.push(contact);

        fs.writeFileSync('data/contacts.json', JSON.stringify(contacts));

        console.log('terimakasih sudah memasukan data.');

        rl.close();
    });
})