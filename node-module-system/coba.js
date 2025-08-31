function cetakNama(nama) {
    return `hallo, nama saya ${nama}`;
}

const PI = 3.54;

const mahasiswa = {
    nama: 'dodi andik',
    umur: 20,
    cetakMhs() {
        return `hallo, nama saya ${this.nama} dan saya ${this.umur} tahun`;
    },
};


class Orang {
    constructor() {
        console.log('objeck orang telah di buat!!');
    }
}

// module.exports.PI = PI;
// module.exports.cetakNama = cetakNama;
// module.exports.mahasiswa = mahasiswa;
// module.exports.Orang = Orang;


// module.exports = {
//     cetakNama: cetakNama,
//     PI: PI,
//     mahasiswa: mahasiswa,
//     Orang: Orang,
// };


module.exports = { cetakNama, PI, mahasiswa, Orang};