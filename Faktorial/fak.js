const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question("Masukkan angka: ", (n) => {
    n = parseInt(n);
    let hasil = 1;

    for (let i = 1; i <= n; i++) {
        hasil *= i;
    }

    console.log("Faktorial =", hasil);
    readline.close();
});