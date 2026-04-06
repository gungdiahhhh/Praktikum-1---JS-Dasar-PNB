// 1. Seleksi elemen
const btn = document.getElementById("btnHitung");
const btnReset = document.getElementById("btnReset");
const outputBox = document.getElementById("hasil");

// 2. Fungsi Hitung
  const hitungTotal = () => {
    //Ambil Value
  const nama = document.getElementById("namaBarang").value;
  const harga = Number(document.getElementById("hargaBarang").value);
  const jumlah = Number(document.getElementById("jumlahBeli").value);

  // Validasi Sederhana
  if (nama === "" || harga <= 0 || jumlah <= 0) {
    outputBox.innerHTML = "<span class='text-danger'>Mohon lengkapi data dengan benar!</span>";
    return;
  }

  //Kalkulasi
  const subtotal = harga * jumlah;
  const pajak = subtotal * 0.11;
  let totalBayar = subtotal + pajak;
  let diskon = 0;

  // Diskon 5% jika > 1jt
  if (totalBayar > 1000000) {
    diskon = totalBayar * 0.05;
    totalBayar -= diskon;
  }

  // Tampilkan secara dinamis ke HTML
  outputBox.innerHTML = `
    <div class="text-success">Perhitungan Berhasil:</div>
    <hr>
    Item: <strong>${nama}</strong> <br>
    Subtotal: Rp ${subtotal.toLocaleString('id-ID')} <br>
    Pajak (11%): Rp ${pajak.toLocaleString('id-ID')} <br>
    Diskon: Rp ${diskon.toLocaleString('id-ID')} <br>
    <hr>
    <strong>Total Bayar: Rp ${totalBayar.toLocaleString('id-ID')}</strong>
  `;

  // Warna dinamis
  if (diskon > 0) {
    outputBox.style.backgroundColor = "yellow";
  } else {
    outputBox.style.backgroundColor = "#e9ecef";
  }

// Console log untuk debugging (Sangat disarankan untuk mahasiswa)
  console.log(`Transaksi ${nama} berhasil diproses.`);
};



// 4. Fungsi Reset
const resetForm = () => {
  document.getElementById("namaBarang").value = "";
  document.getElementById("hargaBarang").value = "";
  document.getElementById("jumlahBeli").value = "";

  outputBox.innerHTML = "<p id='labelHasil'>Hasil perhitungan akan muncul di sini.</p>";
  outputBox.style.backgroundColor = "#e9ecef";
};

// 3. Event Listener
btn.addEventListener("click", hitungTotal);
btnReset.addEventListener("click", resetForm);

