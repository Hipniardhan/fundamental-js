const lessons = [
  {
    id: "variabel",
    category: "materi",
    badge: "Fundamental",
    title: "Variabel (let & const)",
    desc: "Variabel adalah wadah untuk menyimpan data. Gunakan const untuk nilai yang tidak boleh diubah ulang, dan let untuk nilai yang dapat berubah di kemudian hari.",
    descSmp:
      "Bayangkan variabel seperti kotak bekal atau loker yang diberi label nama. 'const' itu kayak kotak yang isinya sudah di-lem mati (nggak bisa diganti lagi, misal: tanggal lahir). 'let' itu kayak kotak biasa yang isinya boleh kamu tukar-tukar (misal: jumlah uang jajan di dompet).",
    example: `// Membuat variabel const yang nilainya tetap\nconst nama = "Budi";\n\n// Membuat variabel let yang nilainya bisa berubah\nlet umur = 24;\n\n// Mengubah isi variabel umur\numur = 25;\n\n// Menampilkan hasil ke layar\nconsole.log(nama, umur);`,
    problem:
      "Buat variabel tetap bernama negara dengan isi 'Indonesia', lalu buat variabel saldo awal bernilai 50000. Tambahkan 25000 ke saldo tersebut, kemudian tampilkan negara dan saldo akhirnya.",
    pseudo:
      "1. Simpan 'Indonesia' di wadah tetap (const).\n2. Simpan 50000 di wadah yang bisa berubah (let).\n3. Ubah saldo menjadi saldo + 25000.\n4. Tampilkan negara dan saldo.",
    hint: "Pastikan kamu memakai const untuk negara dan let untuk saldo agar saldo bisa diubah.",
    solutionNote:
      "Gunakan const untuk negara karena nilainya tidak berubah, dan let untuk saldo karena nilainya dijumlahkan ulang.",
    solution: `// Negara nilainya tetap sehingga pakai const\nconst negara = "Indonesia";\n\n// Saldo bisa berubah sehingga pakai let\nlet saldo = 50000;\n\n// Menambah saldo sebesar 25000\nsaldo = saldo + 25000;\n\n// Menampilkan hasil akhir (Indonesia 75000)\nconsole.log(negara, saldo);`,
    starter: `const kota = "Jakarta";\nlet kopi = 1;\nkopi = kopi + 1;\n\nconsole.log(kota, kopi);`,
  },
  {
    id: "ifelse",
    category: "materi",
    badge: "Fundamental",
    title: "If / Else & Operator Logika",
    desc: "Percabangan if/else digunakan untuk menjalankan blok kode tertentu berdasarkan apakah suatu kondisi bernilai true atau false.",
    descSmp:
      "Ibaratnya seperti satpam di gerbang sekolah. 'Kalau (if) kamu pakai seragam lengkap, boleh masuk. Kalau nggak (else), disuruh pulang'. Program akan mengecek syaratnya dulu sebelum memutuskan mau ngapain.",
    example: `// Menyimpan nilai ujian\nconst nilai = 80;\n\n// Cek apakah nilai minimal 75\nif (nilai >= 75) {\n  // Dijalankan jika syarat benar (true)\n  console.log("Lulus");\n} else {\n  // Dijalankan jika syarat salah (false)\n  console.log("Remedial");\n}`,
    problem:
      "Jika total belanja minimal 100000, cetak 'Gratis Ongkir'. Jika kurang dari 100000, cetak 'Kena Ongkir'.",
    pseudo:
      "1. Simpan total belanja ke variabel.\n2. Jika belanja >= 100000 -> cetak 'Gratis Ongkir'.\n3. Selain itu -> cetak 'Kena Ongkir'.",
    hint: "Gunakan operator >= (lebih besar atau sama dengan), bukan > saja.",
    solutionNote:
      "Gunakan operator >= untuk mengecek batas minimal 100000 di dalam blok if.",
    solution: `// Total belanja pelanggan\nconst belanja = 120000;\n\n// Cek syarat minimal gratis ongkir\nif (belanja >= 100000) {\n  console.log("Gratis Ongkir");\n} else {\n  console.log("Kena Ongkir");\n}`,
    starter: `const jam = 14;\n\nif (jam < 12) {\n  console.log("Selamat Pagi");\n} else {\n  console.log("Selamat Siang");\n}`,
  },
  {
    id: "ternary",
    category: "materi",
    badge: "Fundamental React Bridge",
    title: "Ternary & Short-Circuit (? :, &&, ||)",
    desc: "Ternary (kondisi ? benar : salah) adalah bentuk singkat if/else. Short-circuit (&& dan ||) dipakai untuk menampilkan nilai atau komponen secara kondisional, sangat umum di React.",
    descSmp:
      "Ternary itu seperti versi cepat satpam sekolah dalam satu kalimat: 'Pakai seragam? Masuk : Pulang'. Kalau '&&' artinya 'Jika syarat benar, lanjut kerjakan ini'.",
    example: `const isLogin = true;\n\n// Ternary operator\nconst status = isLogin ? "Sudah Login" : "Belum Login";\nconsole.log(status);\n\n// Short-circuit && (tampil jika isLogin true)\nisLogin && console.log("Halo Admin");\n\n// Short-circuit || (nilai cadangan jika kosong)\nconst nama = "";\nconsole.log(nama || "Tamu");`,
    problem:
      "Diberikan variabel stok = 0. Gunakan ternary untuk menghasilkan 'Tersedia' jika stok > 0 atau 'Habis' jika tidak.",
    pseudo:
      "1. Simpan stok = 0.\n2. Cek kondisi stok > 0 dengan tanda '?'.\n3. Jika benar pilih 'Tersedia', jika salah pilih 'Habis'.",
    hint: "Formatnya: const label = stok > 0 ? 'Tersedia' : 'Habis';",
    solutionNote:
      "Ternary selalu mengembalikan salah satu dari dua nilai, cocok disimpan ke variabel atau dipakai di JSX React.",
    solution: `const stok = 0;\n\n// Jika stok > 0 -> Tersedia, jika tidak -> Habis\nconst label = stok > 0 ? "Tersedia" : "Habis";\n\nconsole.log(label);`,
    starter: `const umur = 18;\nconst izin = umur >= 17 ? "Boleh bikin KTP" : "Belum boleh";\nconsole.log(izin);`,
  },
  {
    id: "loop",
    category: "materi",
    badge: "Fundamental",
    title: "For Loop",
    desc: "For loop adalah perulangan yang mengeksekusi blok kode secara berulang selama kondisi tertentu masih terpenuhi, lengkap dengan hitungan awal, batas, dan penambahan.",
    descSmp:
      "Bayangkan guru olahraga nyuruh kamu lari keliling lapangan 5 putaran. Kamu mulai dari putaran 1, terus ngecek 'sudah 5 belum?', kalau belum ya lanjut lari lagi sambil nambah hitungan +1 sampai selesai.",
    example: `// i mulai dari 1; ulangi selama i <= 5; setiap selesai tambah i + 1\nfor (let i = 1; i <= 5; i++) {\n  // Menampilkan urutan putaran sekarang\n  console.log("Hitungan ke-" + i);\n}`,
    problem:
      "Hitung jumlah seluruh bilangan genap dari 1 sampai 10 menggunakan for loop (hasil akhirnya 30).",
    pseudo:
      "1. Siapkan jumlahGenap = 0.\n2. Ulangi i dari 1 sampai 10.\n3. Jika i % 2 === 0 -> tambahkan i ke jumlahGenap.\n4. Cetak jumlahGenap.",
    hint: "Cek angka genap dengan sisa bagi 2 sama dengan 0 (i % 2 === 0).",
    solutionNote:
      "Siapkan wadah jumlahGenap = 0, lalu tambahkan i hanya ketika i habis dibagi 2 (i % 2 === 0).",
    solution: `// Wadah penampung jumlah bilangan genap\nlet jumlahGenap = 0;\n\n// Loop angka 1 sampai 10\nfor (let i = 1; i <= 10; i++) {\n  // Cek apakah i bilangan genap\n  if (i % 2 === 0) {\n    jumlahGenap += i;\n  }\n}\n\n// Hasilnya 30 (2 + 4 + 6 + 8 + 10)\nconsole.log(jumlahGenap);`,
    starter: `let total = 0;\nfor (let i = 1; i <= 5; i++) {\n  total += i;\n}\nconsole.log(total);`,
  },
  {
    id: "array",
    category: "materi",
    badge: "Fundamental",
    title: "Array Dasar",
    desc: "Array adalah struktur data yang menyimpan banyak nilai dalam satu variabel secara berurutan. Setiap elemen memiliki nomor indeks yang selalu dimulai dari 0.",
    descSmp:
      "Bayangkan array seperti rak sepatu atau gerbong kereta. Semua barang disimpan rapi dalam satu barisan. Uniknya di dunia komputer, nomor urut gerbong pertama bukan 1, tapi selalu mulai dari 0.",
    example: `// Membuat array berisi 3 buah\nconst buah = ["Apel", "Jeruk", "Mangga"];\n\n// Mengambil data pertama (indeks 0 = "Apel")\nconsole.log(buah[0]);\n\n// Melihat jumlah total isi array (hasilnya 3)\nconsole.log(buah.length);`,
    problem:
      "Diberikan array nilai = [70, 85, 90]. Ambil dan cetak elemen terakhirnya menggunakan properti length.",
    pseudo:
      "1. Buat array nilai.\n2. Hitung indeks terakhir: nilai.length - 1.\n3. Ambil elemen pada indeks tersebut dan cetak.",
    hint: "Karena ada 3 item, length-nya 3, tapi indeks terakhirnya adalah 2.",
    solutionNote:
      "Karena indeks array mulai dari 0, indeks elemen terakhir selalu array.length - 1.",
    solution: `// Array nilai siswa\nconst nilai = [70, 85, 90];\n\n// Mengambil elemen terakhir (indeks ke-2)\nconst terakhir = nilai[nilai.length - 1];\n\nconsole.log(terakhir);`,
    starter: `const angka = [10, 20, 30];\nangka.push(40);\nconsole.log(angka);`,
  },
  {
    id: "function",
    category: "materi",
    badge: "Fundamental",
    title: "Function & Return",
    desc: "Function adalah blok kode yang dirancang untuk melakukan tugas tertentu dan bisa dipanggil berulang kali dengan input (parameter) berbeda. 'return' mengembalikan hasil akhir.",
    descSmp:
      "Ibaratnya seperti mesin jus buah. Kamu kasih buah (parameter) ke dalamnya, mesinnya memproses, lalu mengeluarkan segelas jus (return). Kamu nggak perlu bikin mesin baru setiap kali mau minum jus.",
    example: `// Membuat fungsi bernama tambah dengan 2 input (a dan b)\nfunction tambah(a, b) {\n  // Mengembalikan hasil penjumlahan ke pemanggil\n  return a + b;\n}\n\n// Memanggil fungsi dengan angka 5 dan 3\nconsole.log(tambah(5, 3));`,
    problem:
      "Buat function luasPersegi(sisi) yang mengembalikan luas persegi (sisi * sisi), lalu cetak hasil untuk sisi = 6.",
    pseudo:
      "1. Buat function bernama luasPersegi dengan parameter sisi.\n2. Kembalikan nilai sisi * sisi.\n3. Panggil luasPersegi(6) di dalam console.log.",
    hint: "Jangan lupa kata kunci return sebelum sisi * sisi.",
    solutionNote:
      "Gunakan return agar hasil perkalian dikirim keluar dari fungsi dan bisa langsung dicetak.",
    solution: `// Mendefinisikan fungsi luasPersegi\nfunction luasPersegi(sisi) {\n  // Mengembalikan hasil perkalian sisi\n  return sisi * sisi;\n}\n\n// Memanggil fungsi dengan sisi 6 (output: 36)\nconsole.log(luasPersegi(6));`,
    starter: `const kali = (a, b) => a * b;\nconsole.log(kali(4, 5));`,
  },
  {
    id: "string-methods",
    category: "materi",
    badge: "Fundamental Method",
    title: "String Methods",
    desc: "Method bawaan untuk mengolah teks: toLowerCase(), toUpperCase(), trim(), includes(), slice(), dan split().",
    descSmp:
      "Bayangkan teks seperti kalimat di buku tulis. Method string itu seperti alat tulis: trim() untuk menghapus spasi sisa di pinggir, toUpperCase() jadi huruf kapital semua, includes() untuk mencari apakah ada kata tertentu, dan split() untuk memotong kalimat menjadi potongan kata.",
    example: `// Teks awal dengan spasi berlebih\nconst teks = "  Belajar JS Seru  ";\n\n// Menghapus spasi di awal dan akhir\nconsole.log(teks.trim());\n\n// Mengubah jadi huruf kecil semua\nconsole.log(teks.trim().toLowerCase());\n\n// Cek apakah mengandung kata "JS" (true)\nconsole.log(teks.includes("JS"));\n\n// Memecah kalimat berdasarkan spasi menjadi array\nconsole.log(teks.trim().split(" "));`,
    problem:
      "Bersihkan spasi di pinggir teks '  halO dunia  ', ubah menjadi huruf kapital semua, lalu cek apakah mengandung kata 'DUNIA'.",
    pseudo:
      "1. Hapus spasi pinggir dengan trim().\n2. Ubah ke huruf besar dengan toUpperCase().\n3. Cek keberadaan 'DUNIA' dengan includes().",
    hint: "Kamu bisa menggabungkannya: kalimat.trim().toUpperCase()",
    solutionNote:
      "Rangkai trim() lalu toUpperCase(), kemudian simpan ke variabel baru sebelum dicek dengan includes().",
    solution: `// Teks mentah\nconst kalimat = "  halO dunia  ";\n\n// Rapikan spasi dan ubah ke huruf kapital\nconst rapi = kalimat.trim().toUpperCase();\n\n// Cetak teks rapi dan hasil pengecekan\nconsole.log(rapi);\nconsole.log(rapi.includes("DUNIA"));`,
    starter: `const s = "  Halo JavaScript  ";\nconsole.log(s.trim().toUpperCase());\nconsole.log(s.trim().slice(0, 4));`,
  },
  {
    id: "number-math-methods",
    category: "materi",
    badge: "Fundamental Method",
    title: "Number & Math Methods",
    desc: "Method untuk konversi dan pembulatan angka: Number(), parseInt(), Math.floor(), Math.ceil(), dan Math.round().",
    descSmp:
      "Anggap saja ini tukang ukur dan kasir. Number() mengubah tulisan angka jadi angka asli. Math.floor() selalu membulatkan ke bawah (lantai), Math.ceil() selalu ke atas (langit-langit), dan Math.round() membulatkan ke angka terdekat.",
    example: `// Mengubah string menjadi number\nconsole.log(Number("42") + 8);\n\n// Mengambil bilangan bulat dari string\nconsole.log(parseInt("25px"));\n\n// Pembulatan ke bawah, atas, dan terdekat\nconsole.log(Math.floor(4.9));\nconsole.log(Math.ceil(4.1));\nconsole.log(Math.round(4.5));`,
    problem:
      "Ubah string '12.7' menjadi angka, bulatkan ke bawah dengan Math.floor(), lalu tambahkan 8.",
    pseudo:
      "1. Ubah '12.7' jadi number dengan Number().\n2. Bulatkan ke bawah pakai Math.floor().\n3. Tambahkan hasilnya dengan 8.",
    hint: "Math.floor(Number('12.7')) akan menghasilkan 12.",
    solutionNote:
      "Gunakan Number('12.7') di dalam Math.floor(), baru jumlahkan dengan 8.",
    solution: `// String angka desimal\nconst data = "12.7";\n\n// Konversi ke number lalu bulatkan ke bawah (hasil: 12)\nconst bulat = Math.floor(Number(data));\n\n// Tambahkan 8 (hasil: 20)\nconsole.log(bulat + 8);`,
    starter: `const harga = "19.8";\nconsole.log(Math.ceil(Number(harga)));\nconsole.log(Math.round(Number(harga)));`,
  },
  {
    id: "array-mutator",
    category: "materi",
    badge: "Fundamental Method",
    title: "Array Mutator & Cek Dasar",
    desc: "Method dasar untuk mengubah isi array (push, pop, shift, unshift), mencari elemen (includes, indexOf), dan menggabungkan jadi teks (join).",
    descSmp:
      "Bayangkan antrean kasir. push() menambah orang di belakang, pop() mengeluarkan yang paling belakang, unshift() menyelip di paling depan, shift() mengeluarkan yang paling depan. includes() cuma nanya 'ada nggak orang ini?'.",
    example: `const antrean = ["Ani", "Budi"];\n\n// Tambah di belakang\nantrean.push("Cici");\n\n// Tambah di depan\nantrean.unshift("Dodi");\n\n// Cek apakah "Budi" ada di antrean & cari indeksnya\nconsole.log(antrean.includes("Budi"));\nconsole.log(antrean.indexOf("Budi"));\n\n// Gabungkan semua elemen jadi string\nconsole.log(antrean.join(" - "));`,
    problem:
      "Mulai dari array ['Kopi', 'Teh']. Tambahkan 'Susu' di belakang, hapus item paling depan, lalu gabungkan dengan tanda ', '.",
    pseudo:
      "1. Buat array ['Kopi', 'Teh'].\n2. Tambah 'Susu' di akhir (push).\n3. Hapus elemen pertama (shift).\n4. Gabungkan menjadi string dengan join(', ').",
    hint: "shift() menghapus indeks ke-0, bukan pop().",
    solutionNote:
      "Pakai push('Susu'), shift() untuk hapus depan, lalu join(', ').",
    solution: `// Array awal minuman\nconst menu = ["Kopi", "Teh"];\n\n// Tambah Susu di belakang\nmenu.push("Susu");\n\n// Hapus elemen paling depan ("Kopi")\nmenu.shift();\n\n// Cetak hasil akhir: "Teh, Susu"\nconsole.log(menu.join(", "));`,
    starter: `const hobi = ["Lari", "Ngopi"];\nhobi.push("Coding");\nhobi.pop();\nconsole.log(hobi.join(" | "));`,
  },
  {
    id: "kata-even-odd",
    category: "latihan",
    badge: "Codewars 8 Kyu",
    title: "Even or Odd",
    desc: "Buat function evenOrOdd(number) yang mengembalikan string 'Even' jika bilangan genap, atau 'Odd' jika bilangan ganjil.",
    descSmp:
      "Bayangkan kamu punya sejumlah permen mau dibagi rata ke 2 orang. Kalau nggak ada sisa (sisa 0), berarti jumlahnya Genap (Even). Kalau ada sisa 1, berarti Ganjil (Odd). Operator '%' dipakai buat ngecek sisa bagi ini.",
    example: `// Jika 2 dibagi 2 sisanya 0 -> Genap\nevenOrOdd(2) // -> "Even"\n\n// Jika 7 dibagi 2 sisanya 1 -> Ganjil\nevenOrOdd(7) // -> "Odd"`,
    problem:
      "Buat function evenOrOdd(number) yang mengembalikan 'Even' atau 'Odd'.",
    pseudo:
      "1. Terima parameter number.\n2. Cek sisa bagi: number % 2 === 0.\n3. Jika benar return 'Even', selain itu return 'Odd'.",
    hint: "Perhatikan huruf besar di 'Even' dan 'Odd'.",
    solutionNote:
      "Operator % menghitung sisa bagi terhadap 2. Jika sisanya 0, maka genap.",
    solution: `// Fungsi pengecek genap atau ganjil\nfunction evenOrOdd(number) {\n  // Sisa bagi 2 sama dengan 0 berarti genap\n  if (number % 2 === 0) {\n    return "Even";\n  }\n  // Selain itu berarti ganjil\n  return "Odd";\n}\n\nconsole.log(evenOrOdd(-4));\nconsole.log(evenOrOdd(13));`,
    starter: `function evenOrOdd(number) {\n  \n}\n\nconsole.log(evenOrOdd(4));\nconsole.log(evenOrOdd(7));`,
    test: function (fnCode) {
      const fn = new Function(fnCode + "\nreturn evenOrOdd;")();
      return (
        fn(2) === "Even" &&
        fn(7) === "Odd" &&
        fn(0) === "Even" &&
        fn(-4) === "Even"
      );
    },
  },
  {
    id: "kata-greeting",
    category: "latihan",
    badge: "Codewars 8 Kyu",
    title: "Returning Strings",
    desc: "Buat function greet(name) yang menggabungkan teks sehingga mengembalikan kalimat persis: 'Hello, <name> how are you doing today?'",
    descSmp:
      "Kayak nulis surat undangan ulang tahun yang bagian namanya masih kosong. Kamu tinggal tempelkan nama temanmu di tengah-tengah kalimat yang sudah jadi.",
    example: `// Menyisipkan nama "Ryan" ke dalam template kalimat\ngreet("Ryan") // -> "Hello, Ryan how are you doing today?"`,
    problem:
      "Buat function greet(name) yang mengembalikan 'Hello, <name> how are you doing today?'.",
    pseudo:
      "1. Terima parameter name.\n2. Gabungkan 'Hello, ' + name + ' how are you doing today?'.\n3. Return kalimat tersebut.",
    hint: "Bisa pakai tanda + atau template literal `Hello, ${name} how are you doing today?`.",
    solutionNote:
      "Perhatikan spasi, koma, dan tanda tanya agar persis sama dengan format soal.",
    solution: `// Fungsi penyapa sesuai format Codewars\nfunction greet(name) {\n  // Menggabungkan teks awal, parameter name, dan teks akhir\n  return "Hello, " + name + " how are you doing today?";\n}\n\nconsole.log(greet("Rina"));`,
    starter: `function greet(name) {\n  \n}\n\nconsole.log(greet("Budi"));`,
    test: function (fnCode) {
      const fn = new Function(fnCode + "\nreturn greet;")();
      return fn("Ryan") === "Hello, Ryan how are you doing today?";
    },
  },
  {
    id: "kata-sum-mixed",
    category: "latihan",
    badge: "Codewars 8 Kyu",
    title: "Sum Mixed Array",
    desc: "Diberikan array yang berisi campuran tipe number dan string angka, ubah semuanya menjadi number lalu kembalikan jumlah totalnya.",
    descSmp:
      "Bayangkan kamu punya celengan isinya uang beneran (number) dan kertas bertuliskan angka (string). Sebelum dihitung totalnya, semua kertas itu harus kamu tukar dulu jadi uang beneran pakai Number() supaya bisa dijumlahkan, bukan cuma dijejerkan.",
    example: `// Array campuran: 9, 3, '7', '3'\n// Setelah semua jadi angka: 9 + 3 + 7 + 3 = 22\nsumMix([9, 3, '7', '3']) // -> 22`,
    problem:
      "Buat function sumMix(x) yang mengembalikan total penjumlahan semua elemen sebagai number.",
    pseudo:
      "1. Siapkan total = 0.\n2. Loop semua isi array x.\n3. Ubah x[i] menjadi number pakai Number(x[i]).\n4. Tambahkan ke total, lalu return total.",
    hint: "Jangan langsung total += x[i] karena string akan digabung sebagai teks.",
    solutionNote:
      "Konversi setiap elemen dengan Number() sebelum ditambahkan ke variabel total.",
    solution: `// Menjumlahkan array campuran number dan string\nfunction sumMix(x) {\n  let total = 0;\n  // Iterasi setiap elemen array\n  for (let i = 0; i < x.length; i++) {\n    // Konversi elemen ke number lalu tambahkan\n    total += Number(x[i]);\n  }\n  return total;\n}\n\nconsole.log(sumMix(["5", "0", 9, 3, 2, 1, "9", 6, 7]));`,
    starter: `function sumMix(x) {\n  let total = 0;\n  \n  return total;\n}\n\nconsole.log(sumMix([9, 3, '7', '3']));`,
    test: function (fnCode) {
      const fn = new Function(fnCode + "\nreturn sumMix;")();
      return (
        fn([9, 3, "7", "3"]) === 22 &&
        fn(["5", "0", 9, 3, 2, 1, "9", 6, 7]) === 42
      );
    },
  },
  {
    id: "kata-reverse",
    category: "latihan",
    badge: "Codewars 8 Kyu",
    title: "Reversed Strings",
    desc: "Buat function solution(str) yang membalik urutan karakter dari string yang diberikan dari belakang ke depan.",
    descSmp:
      "Kayak kamu nulis kata di kartu-kartu huruf terpisah. Pertama dipecah jadi kartu per huruf (.split), terus urutan kartunya dibalik dari belakang (.reverse), lalu ditempel lagi jadi satu kata (.join).",
    example: `// Membalik kata "world" menjadi "dlrow"\nsolution("world") // -> "dlrow"`,
    problem:
      "Balikkan urutan huruf pada string str menggunakan function solution(str).",
    pseudo:
      "1. Pecah string jadi array per huruf dengan split('').\n2. Balik urutan array dengan reverse().\n3. Gabungkan kembali menjadi string dengan join('').",
    hint: "Rangkai ketiga method itu dalam satu baris return.",
    solutionNote:
      "String tidak memiliki method .reverse() langsung, jadi ubah dulu ke array lewat split('').",
    solution: `// Membalik urutan karakter pada string\nfunction solution(str) {\n  // Pecah jadi array, balik urutannya, lalu gabungkan lagi\n  return str.split("").reverse().join("");\n}\n\nconsole.log(solution("hello"));`,
    starter: `function solution(str) {\n  \n}\n\nconsole.log(solution("world"));`,
    test: function (fnCode) {
      const fn = new Function(fnCode + "\nreturn solution;")();
      return fn("world") === "dlrow" && fn("hello") === "olleh";
    },
  },
  {
    id: "adv-object-destructure",
    category: "advance",
    badge: "Advance Object",
    title: "Object, Destructuring & Spread (...)",
    desc: "Object menyimpan data dalam pasangan key: value. Destructuring memudahkan kita mengambil properti menjadi variabel, sedangkan spread (...) menyalin atau menggabungkan object/array tanpa mengubah aslinya.",
    descSmp:
      "Bayangkan object seperti kartu identitas (ada nama, umur, kota). Destructuring itu seperti langsung mencabut stiker 'nama' dan 'kota' dari kartu biar gampang dipakai. Spread (...) itu seperti memfotokopi isi kartu lama ke kartu baru lalu menambah informasi tambahan.",
    example: `const user = { nama: "Raka", umur: 24, kota: "Jakarta" };\n\n// Destructuring properti\nconst { nama, kota } = user;\nconsole.log(nama, kota);\n\n// Spread: salin user lalu ubah umur tanpa merusak object asli\nconst userBaru = { ...user, umur: 25 };\nconsole.log(userBaru);`,
    problem:
      "Diberikan produk = { nama: 'Kopi', harga: 15000 }. Ambil harga lewat destructuring, lalu buat objek baru produkPromo dengan spread yang mengubah harga menjadi 12000.",
    pseudo:
      "1. Destructure properti harga dari produk.\n2. Buat produkPromo = { ...produk, harga: 12000 }.\n3. Cetak harga lama dan produkPromo.",
    hint: "Gunakan kurung kurawal { ...produk, harga: 12000 } agar properti nama ikut tersalin.",
    solutionNote:
      "Properti yang ditulis setelah ...produk akan menimpa nilai properti yang sama di object baru.",
    solution: `const produk = { nama: "Kopi", harga: 15000 };\n\n// Destructuring properti harga\nconst { harga } = produk;\n\n// Spread untuk membuat salinan dengan harga baru\nconst produkPromo = { ...produk, harga: 12000 };\n\nconsole.log(harga);\nconsole.log(produkPromo);`,
    starter: `const profil = { user: "Andi", level: 1 };\nconst { user } = profil;\nconst naikLevel = { ...profil, level: 2 };\nconsole.log(user, naikLevel);`,
  },
  {
    id: "adv-map-reduce",
    category: "advance",
    badge: "Advance Array",
    title: ".map() & .reduce()",
    desc: ".map() membuat array baru dengan mengubah setiap elemen. .reduce() menggabungkan seluruh elemen array menjadi satu nilai akhir (misalnya jumlah total).",
    descSmp:
      "Bayangkan .map() seperti pabrik yang mengubah semua kentang jadi keripik (jumlahnya tetap sama, bentuknya berubah). Sedangkan .reduce() seperti blender yang menggabungkan semua potongan buah menjadi 1 gelas jus.",
    example: `const angka = [1, 2, 3, 4];\n\n// Mengalikan setiap elemen dengan 2\nconst kaliDua = angka.map((n) => n * 2);\nconsole.log(kaliDua);\n\n// Menjumlahkan semua isi array (mulai dari 0)\nconst total = angka.reduce((acc, cur) => acc + cur, 0);\nconsole.log(total);`,
    problem:
      "Diberikan array harga = [10000, 20000, 30000]. Naikkan tiap harga 10% menggunakan .map(), lalu hitung totalnya menggunakan .reduce().",
    pseudo:
      "1. Kalikan tiap elemen array harga dengan 1.1 lewat .map().\n2. Jumlahkan semua hasilnya lewat .reduce() mulai dari 0.\n3. Cetak hargaBaru dan total.",
    hint: "Di reduce, parameter kedua (0) adalah nilai awal akumulator.",
    solutionNote:
      "Gunakan n * 1.1 di dalam .map(), kemudian sambungkan langsung ke .reduce((acc, cur) => acc + cur, 0).",
    solution: `const harga = [10000, 20000, 30000];\n\n// Naikkan tiap harga 10% dengan .map()\nconst hargaBaru = harga.map((h) => h * 1.1);\n\n// Jumlahkan semuanya dengan .reduce()\nconst total = hargaBaru.reduce((acc, cur) => acc + cur, 0);\n\nconsole.log(hargaBaru);\nconsole.log(total);`,
    starter: `const angka = [2, 4, 6];\nconst kuadrat = angka.map((n) => n * n);\nconst total = kuadrat.reduce((acc, cur) => acc + cur, 0);\nconsole.log(kuadrat, total);`,
  },
  {
    id: "adv-filter-find",
    category: "advance",
    badge: "Advance Array",
    title: ".filter(), .find(), .some(), .every()",
    desc: ".filter() mengambil semua elemen yang lolos syarat ke array baru. .find() hanya mengambil 1 elemen pertama yang cocok. .some() cek apakah minimal satu lolos, .every() cek apakah semuanya lolos.",
    descSmp:
      "Ibarat menyaring buah di keranjang: .filter() mengambil semua apel yang merah ke keranjang baru. .find() cukup mengambil 1 apel merah pertama yang ketemu. .some() cuma tanya 'ada apel busuk nggak?', dan .every() tanya 'semuanya apel segar kan?'.",
    example: `const nilai = [60, 75, 85, 90];\n\n// Ambil semua nilai >= 75\nconsole.log(nilai.filter((n) => n >= 75));\n\n// Ambil nilai pertama yang > 80\nconsole.log(nilai.find((n) => n > 80));\n\n// Cek apakah ada nilai < 65 (true)\nconsole.log(nilai.some((n) => n < 65));\n\n// Cek apakah semua nilai >= 50 (true)\nconsole.log(nilai.every((n) => n >= 50));`,
    problem:
      "Diberikan array umur = [12, 17, 20, 24]. Ambil semua umur yang >= 17 dengan .filter(), lalu cek apakah semua sudah >= 18 dengan .every().",
    pseudo:
      "1. Pakai umur.filter(u => u >= 17) untuk menyaring.\n2. Pakai umur.every(u => u >= 18) untuk mengecek semua.\n3. Cetak kedua hasilnya.",
    hint: ".every() akan mengembalikan false karena ada umur 12 dan 17.",
    solutionNote:
      "Hasil .filter() adalah array baru, sedangkan .every() selalu mengembalikan boolean true atau false.",
    solution: `const umur = [12, 17, 20, 24];\n\n// Filter umur minimal 17\nconst cukupUmur = umur.filter((u) => u >= 17);\n\n// Cek apakah semuanya minimal 18\nconst semuaDewasa = umur.every((u) => u >= 18);\n\nconsole.log(cukupUmur);\nconsole.log(semuaDewasa);`,
    starter: `const skor = [45, 70, 88, 92];\nconsole.log(skor.filter((s) => s >= 70));\nconsole.log(skor.find((s) => s >= 80));`,
  },
  {
    id: "adv-sort-from",
    category: "advance",
    badge: "Advance Array",
    title: ".sort() & Array.from()",
    desc: ".sort() mengurutkan isi array (untuk angka wajib pakai compare function (a, b) => a - b). Array.from() membuat array baru dari string atau objek berproperti length.",
    descSmp:
      ".sort() itu kayak merapikan kartu dari angka terkecil ke terbesar. Kalau tidak dikasih aturan (a - b), dia mengurutkan pakai urutan abjad sehingga 10 dianggap lebih kecil dari 2. Array.from() itu seperti mencetak baris kotak kosong lalu langsung mengisinya.",
    example: `// Mengurutkan angka dari kecil ke besar\nconst acak = [10, 2, 30, 5];\nacak.sort((a, b) => a - b);\nconsole.log(acak);\n\n// Membuat array [0, 1, 2, 3] dengan Array.from\nconst deret = Array.from({ length: 4 }, (_, i) => i);\nconsole.log(deret);`,
    problem:
      "Buat fungsi countdown(n) menggunakan Array.from() yang mengembalikan array mundur dari n sampai 0. Contoh: countdown(3) -> [3, 2, 1, 0].",
    pseudo:
      "1. Buat panjang array sebesar n + 1 agar angka 0 ikut masuk.\n2. Di callback (_, i), isi tiap slot dengan n - i.\n3. Return array tersebut.",
    hint: "Jika n = 3, length harus 4 agar menghasilkan [3, 2, 1, 0].",
    solutionNote:
      "Pakai { length: n + 1 } agar angka 0 ikut masuk, lalu isi tiap posisi dengan n - i.",
    solution: `// Membuat array hitung mundur dari n ke 0\nconst countdown = (n) => Array.from({ length: n + 1 }, (_, i) => n - i);\n\nconsole.log(countdown(3));`,
    starter: `const countdown = (n) => Array.from({ length: n + 1 }, (_, i) => n - i);\nconsole.log(countdown(5));`,
    test: function (fnCode) {
      const fn = new Function(fnCode + "\nreturn countdown;")();
      const res = fn(3);
      return Array.isArray(res) && res.join(",") === "3,2,1,0";
    },
  },
  {
    id: "adv-async-await",
    category: "advance",
    badge: "Advance Async",
    title: "Async / Await & Promise Dasar",
    desc: "Async/await memungkinkan kita menulis kode asinkron (seperti memanggil API dengan fetch) seolah-olah berjalan berurutan dari atas ke bawah.",
    descSmp:
      "Bayangkan kamu pesan kopi di kafe. Kamu dapat struk antrean (Promise). Daripada berdiri bengong menghalangi orang lain, barista akan memanggilmu saat kopi sudah jadi (await). Nah, kata 'async' ditaruh di depan fungsi yang boleh pakai 'await' ini.",
    example: `// Simulasi mengambil data dengan Promise\nfunction ambilData() {\n  return new Promise((resolve) => {\n    resolve({ user: "Budi", role: "Frontend" });\n  });\n}\n\n// Fungsi async untuk menunggu hasil Promise\nasync function jalankan() {\n  const data = await ambilData();\n  console.log(data.user, data.role);\n}\n\njalan();`,
    problem:
      "Pahami contoh di atas dan ubah objek yang dikembalikan Promise agar menyertakan properti kota: 'Jakarta', lalu tampilkan di console.",
    pseudo:
      "1. Buat function yang mengembalikan Promise.\n2. Di dalam fungsi async, panggil await pada fungsi tersebut.\n3. Tangkap hasilnya dan cetak properti kota.",
    hint: "Di dalam resolve({ ... }), tambahkan kota: 'Jakarta'.",
    solutionNote:
      "Kata kunci await hanya bisa digunakan di dalam function yang diawali async.",
    solution: `function ambilData() {\n  return new Promise((resolve) => {\n    resolve({ user: "Budi", role: "Frontend", kota: "Jakarta" });\n  });\n}\n\nasync function jalankan() {\n  const data = await ambilData();\n  console.log(data.user, data.kota);\n}\n\njalankan();`,
    starter: `function ambilData() {\n  return new Promise((resolve) => {\n    resolve({ user: "Budi", kota: "Jakarta" });\n  });\n}\n\nasync function jalankan() {\n  const data = await ambilData();\n  console.log(data);\n}\n\njalankan();`,
  },
  {
    id: "adv-kata-sum-mix-pro",
    category: "advance",
    badge: "Latihan Advance Array",
    title: "Sum Mixed Array (.map + .reduce)",
    desc: "Selesaikan kembali soal Sum Mixed Array, tetapi kali ini gunakan chaining .map() dan .reduce() tanpa for loop.",
    descSmp:
      "Sama seperti soal sebelumnya, tapi sekarang kita pakai jalur cepat: pertama semua kertas angka ditukar jadi uang beneran sekaligus pakai .map(Number), lalu langsung dijumlahkan semua pakai .reduce().",
    example: `sumMixPro([9, 3, '7', '3']) // -> 22`,
    problem:
      "Buat function sumMixPro(x) yang mengubah semua elemen array menjadi Number lalu menjumlahkannya menjadi satu angka.",
    pseudo:
      "1. Ubah seluruh isi x menjadi angka pakai .map(Number).\n2. Jumlahkan hasilnya pakai .reduce((total, num) => total + num, 0).\n3. Return hasil akhirnya.",
    hint: "Gunakan method chaining: return x.map(Number).reduce(...);",
    solutionNote:
      "x.map(Number) mengubah setiap item menjadi tipe number, lalu .reduce((a, b) => a + b, 0) menjumlahkannya.",
    solution: `// Versi ringkas menggunakan .map() dan .reduce()\nfunction sumMixPro(x) {\n  return x.map(Number).reduce((total, num) => total + num, 0);\n}\n\nconsole.log(sumMixPro([9, 3, "7", "3"]));`,
    starter: `function sumMixPro(x) {\n  return x.map(Number).reduce((total, num) => total + num, 0);\n}\n\nconsole.log(sumMixPro([9, 3, "7", "3"]));`,
    test: function (fnCode) {
      const fn = new Function(fnCode + "\nreturn sumMixPro;")();
      return (
        fn([9, 3, "7", "3"]) === 22 &&
        fn(["5", "0", 9, 3, 2, 1, "9", 6, 7]) === 42
      );
    },
  },
];

const STORAGE_KEY = "js_playground_completed_v1";
const THEME_KEY = "js_playground_theme_v1";

let completedIds = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let activeLesson = lessons[0];
let solutionVisible = false;
let hintVisible = false;

function syncThemeButtons(isDark) {
  const label = isDark ? "Light" : "Dark";
  ["theme-toggle", "mobile-theme-toggle"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.textContent = label;
  });
}

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    syncThemeButtons(true);
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  syncThemeButtons(isDark);
}

function openSidebar() {
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  const hamburger = document.getElementById("hamburger-btn");
  if (!sidebar || !backdrop) return;
  sidebar.classList.add("open");
  backdrop.classList.add("show");
  if (hamburger) hamburger.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeSidebar() {
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  const hamburger = document.getElementById("hamburger-btn");
  if (!sidebar || !backdrop) return;
  sidebar.classList.remove("open");
  backdrop.classList.remove("show");
  if (hamburger) hamburger.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  if (sidebar && sidebar.classList.contains("open")) {
    closeSidebar();
  } else {
    openSidebar();
  }
}

function updateProgress() {
  const testable = lessons.filter((l) => Boolean(l.test));
  const done = testable.filter((l) => completedIds.includes(l.id)).length;
  document.getElementById("progress-count").textContent =
    `${done}/${testable.length}`;
  const percent =
    testable.length > 0 ? Math.round((done / testable.length) * 100) : 0;
  document.getElementById("progress-fill").style.width = percent + "%";
}

function markCompleted(id) {
  if (!completedIds.includes(id)) {
    completedIds.push(id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    updateProgress();
    renderMenu();
  }
}

function renderMenu() {
  const keyword = document
    .getElementById("search-input")
    .value.trim()
    .toLowerCase();
  const materiList = document.getElementById("menu-materi");
  const latihanList = document.getElementById("menu-latihan");
  const advanceList = document.getElementById("menu-advance");
  materiList.innerHTML = "";
  latihanList.innerHTML = "";
  advanceList.innerHTML = "";

  lessons.forEach((lesson) => {
    const match =
      !keyword ||
      lesson.title.toLowerCase().includes(keyword) ||
      lesson.desc.toLowerCase().includes(keyword);
    if (!match) return;

    const li = document.createElement("li");
    li.className =
      "nav-item" + (lesson.id === activeLesson.id ? " active" : "");

    const titleSpan = document.createElement("span");
    titleSpan.textContent = lesson.title;
    li.appendChild(titleSpan);

    if (completedIds.includes(lesson.id)) {
      const check = document.createElement("span");
      check.className = "check-badge";
      check.textContent = "✓";
      li.appendChild(check);
    }

    li.onclick = () => selectLesson(lesson);

    if (lesson.category === "materi") {
      materiList.appendChild(li);
    } else if (lesson.category === "latihan") {
      latihanList.appendChild(li);
    } else {
      advanceList.appendChild(li);
    }
  });
}

function selectLesson(lesson) {
  activeLesson = lesson;
  solutionVisible = false;
  hintVisible = false;

  document.getElementById("topic-badge").textContent = lesson.badge;
  document.getElementById("topic-title").textContent = lesson.title;
  document.getElementById("topic-desc").textContent = lesson.desc;
  document.getElementById("topic-desc-smp").textContent = lesson.descSmp;
  document.getElementById("topic-example").textContent = lesson.example;
  document.getElementById("topic-problem").textContent = lesson.problem;
  document.getElementById("topic-pseudo").textContent = lesson.pseudo;
  document.getElementById("hint-box").textContent = lesson.hint;
  document.getElementById("hint-box").classList.remove("show");
  document.getElementById("toggle-hint-btn").textContent = "Lihat Hint";

  document.getElementById("solution-note").textContent =
    lesson.solutionNote;
  document.getElementById("topic-solution").textContent = lesson.solution;
  document.getElementById("solution-box").classList.remove("show");
  document.getElementById("toggle-solution-btn").textContent =
    "Lihat Penyelesaian";

  document.getElementById("code-editor").value = lesson.starter;
  document.getElementById("editor-heading").textContent = lesson.test
    ? "Editor Solusi & Auto-Check"
    : "Coba Sendiri";
  document.getElementById("output-box").textContent =
    "Hasil output akan muncul di sini...";

  const idx = lessons.findIndex((l) => l.id === lesson.id);
  document.getElementById("prev-btn").disabled = idx <= 0;
  document.getElementById("next-btn").disabled =
    idx >= lessons.length - 1;

  updateProgress();
  renderMenu();
  closeSidebar();
}

function goPrev() {
  const idx = lessons.findIndex((l) => l.id === activeLesson.id);
  if (idx > 0) selectLesson(lessons[idx - 1]);
}

function goNext() {
  const idx = lessons.findIndex((l) => l.id === activeLesson.id);
  if (idx < lessons.length - 1) selectLesson(lessons[idx + 1]);
}

function toggleHint() {
  hintVisible = !hintVisible;
  document
    .getElementById("hint-box")
    .classList.toggle("show", hintVisible);
  document.getElementById("toggle-hint-btn").textContent = hintVisible
    ? "Sembunyikan Hint"
    : "Lihat Hint";
}

function toggleSolution() {
  solutionVisible = !solutionVisible;
  document
    .getElementById("solution-box")
    .classList.toggle("show", solutionVisible);
  document.getElementById("toggle-solution-btn").textContent =
    solutionVisible ? "Sembunyikan Penyelesaian" : "Lihat Penyelesaian";
}

function resetCode() {
  document.getElementById("code-editor").value = activeLesson.starter;
  document.getElementById("output-box").textContent = "Kode di-reset.";
}

function runCode() {
  const code = document.getElementById("code-editor").value;
  const outputBox = document.getElementById("output-box");
  const logs = [];

  const customConsole = {
    log: (...args) => {
      logs.push(
        args
          .map((a) =>
            typeof a === "object" ? JSON.stringify(a) : String(a),
          )
          .join(" "),
      );
      if (activeLesson.id === "adv-async-await") {
        outputBox.textContent = logs.join("\n");
      }
    },
  };

  try {
    const runner = new Function("console", code);
    runner(customConsole);

    let resultText =
      logs.length > 0
        ? logs.join("\n")
        : "(Menunggu output / tidak ada console.log)";

    if (activeLesson.test) {
      const passed = activeLesson.test(code);
      const statusHtml = passed
        ? `<div class="status-pass">TEST PASSED ✓</div>`
        : `<div class="status-fail">TEST FAILED ✗</div>`;
      const escapedText = resultText
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      outputBox.innerHTML = statusHtml + "\n" + escapedText;
      if (passed) markCompleted(activeLesson.id);
    } else {
      outputBox.textContent = resultText;
    }
  } catch (err) {
    outputBox.innerHTML = `<span class="status-fail">Error:</span> ${err.message}`;
  }
}

const sectionDots = {
  materi: "#4f46e5",
  latihan: "#7c3aed",
  advance: "#0d9488",
};

function applySectionDots() {
  Object.entries(sectionDots).forEach(([key, color]) => {
    const listEl = document.getElementById(`menu-${key}`);
    const sectionEl = listEl?.previousElementSibling;
    if (sectionEl && sectionEl.classList.contains("nav-section")) {
      sectionEl.style.setProperty("--dot-color", color);
    }
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSidebar();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) closeSidebar();
});

initTheme();
applySectionDots();
selectLesson(lessons[0]);
