// Core Module
// File system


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



// const pertanyaan2 = () => {
//     return new Promise((resolve, reject) => {
//         rl.question('masukan noHP anda : ', (noHP) => {
//             resolve(noHP);
//         });
//     });
// };

// const contacts = require('./contacts');

// const main = async () => {
//     const nama = await contacts.tulisPertanyaan('masukan nama anda : ');
//     const noHP = await contacts.tulisPertanyaan('masukan nomor HP anda : ');
//     const email = await contacts.tulisPertanyaan('masukan email anda : ');

//     contacts.simpanContact(nama, noHP, email);
// };

// main();

// rl.question('masukan nama anda : ', (nama) => {
//     rl.question('masukan no HP anda : ', (noHP) => {
//         rl.question('masukan email anda : ', (email) => {
//             const contact = { nama, noHP};
//             const file = fs.readFileSync('data/contacts.json', 'utf-8');
//             const contacts = JSON.parse(file);
            
//             contacts.push(contact);

//             fs.writeFileSync('data/contacts.json', JSON.stringify(contacts));

//             console.log('terimakasih sudah memasukan data.');

//             rl.close();
//         });
//     });
// })



// mengambil argument dari command line
// const command = process.argv[2];
// if(command === 'id') {

// } else if(command === 'remove') {

// } else if(command === 'list') {

// }



const yargs = require("yargs");
const contacts = require("./contacts");

yargs.command({
    command: 'add',
    describe: 'menambahkan contact baru',
    builder: {
        nama: {
            describe: 'nama lengkap',
            demandOption: true,
            type: 'string',
        },
        email: {
            describe: 'email',
            demandOption: true,
            type: 'string',
        },
        noHP: {
            describe: 'nomor HP',
            demandOption: true,
            type: 'string',
        },
    },
    handler(argv) {
        contacts.simpanContact(argv.nama, argv.email, argv.noHP);
    },
})
.demandCommand();

// menampilkan daftar semua nama contact
yargs.command({
    command: 'list',
    describe: 'menampilkan semua nama & no HP contact',
    handler() {
        contacts.listContact();
    },
});

// menampilkan detail sebuah contact
yargs.command({
    command: 'detail',
    describe: 'menampilkan detail sebuah contact berdasarkan nama',
    builder: {
        nama: {
            describe: 'nama lengkap',
            demandOption: true,
            type: 'string',
        },
    },
    handler(argv) {
        contacts.detailContact(argv.nama);
    },
});


// menghapus contact berdasarkan nama
yargs.command({
    command: 'delete',
    describe: 'menghapus sebuah contact berdasarkan nama',
    builder: {
        nama: {
            describe: 'nama lengkap',
            demandOption: true,
            type: 'string',
        },
    },
    handler(argv) {
        contacts.deleteContact(argv.nama);
    },
});

yargs.parse();