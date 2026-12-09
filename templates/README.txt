PANDUAN MEMBUAT TEMPLATE DOCX
=============================

Buatlah file Microsoft Word dengan nama "template.docx" dan simpan di dalam folder ini (templates/).

Anda dapat menggunakan format desain apapun sesuka Anda. Untuk memunculkan data dari website ke dalam Word, ketikkan tag berikut di dalam dokumen Word Anda:

TAG INFORMASI UMUM:
{pewaris}        : Akan diganti dengan Nama Pewaris
{tanggal_wafat}  : Akan diganti dengan Tanggal Wafat
{tirkah}         : Akan diganti dengan Harta Bersih (Tirkah)
{am}             : Akan diganti dengan KPK / Asal Masalah

TAG DAFTAR AHLI WARIS (Gunakan format loop):
Ketik tag {#items} untuk memulai daftar, dan {/items} untuk mengakhirinya.
Semua yang ada di antara kedua tag tersebut akan diulang sebanyak ahli waris yang ada.

Contoh penulisan di dalam Word:

{#items}
Nama Ahli Waris : {nama}
Porsi / Status  : {porsi}
Nominal         : Rp {nominal} {per_orang}
Alasan          : {keterangan}
-----------------------------
{/items}

Setelah file "template.docx" disimpan di folder ini, website akan otomatis menggunakannya saat tombol Download Laporan ditekan.
