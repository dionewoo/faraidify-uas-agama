const fs = require('fs');
const docx = require('docx');
const { Document, Packer, Paragraph, TextRun, AlignmentType, Table, TableRow, TableCell, WidthType, BorderStyle, HeadingLevel } = docx;

const doc = new Document({
    sections: [{
        properties: {},
        children: [
            new Paragraph({
                text: "KOP SURAT DESA ATAU LURAH SETEMPAT",
                alignment: AlignmentType.CENTER,
            }),
            new Paragraph({
                text: "____________________________________________________________________________________",
                alignment: AlignmentType.CENTER,
                spacing: { after: 200 }
            }),
            new Paragraph({
                children: [
                    new TextRun({ text: "SURAT KETERANGAN AHLI WARIS", bold: true, underline: {} })
                ],
                alignment: AlignmentType.CENTER,
            }),
            new Paragraph({
                text: "Nomor: {nomor_surat}",
                alignment: AlignmentType.CENTER,
                spacing: { after: 400 }
            }),
            new Paragraph({
                text: "Yang bertanda tangan di bawah ini:",
                spacing: { after: 200 }
            }),
            new Paragraph({ text: "nama                   : {nama_kades}" }),
            new Paragraph({ 
                text: "jabatan                : {jabatan_kades}",
                spacing: { after: 200 }
            }),
            new Paragraph({
                text: "Menerangkan dengan sebenarnya bahwa:",
                spacing: { after: 200 }
            }),
            new Paragraph({ text: "nama lengkap           : {pewaris}" }),
            new Paragraph({ text: "jenis kelamin          : {jk_pewaris}" }),
            new Paragraph({ text: "tempat tanggal lahir   : {ttl_pewaris}" }),
            new Paragraph({ text: "agama                  : {agama_pewaris}" }),
            new Paragraph({ text: "pekerjaan              : {pekerjaan_pewaris}" }),
            new Paragraph({ 
                text: "alamat                 : {alamat_pewaris}",
                spacing: { after: 200 }
            }),
            new Paragraph({
                text: "Adalah benar penduduk {desa_kelurahan} dan sudah meninggal dunia pada {waktu_wafat} di {lokasi_meninggal} disebabkan {penyebab_kematian} dan telah dikebumikan di {lokasi_pemakaman}. Selanjutnya, diterangkan bahwa daftar nama berikut merupakan ahli waris yang sah dari Almarhum {pewaris} dan kami bertanggung jawab atas pernyataan ini.",
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 200 }
            }),
            new Table({
                width: { size: 100, type: WidthType.PERCENTAGE },
                rows: [
                    new TableRow({
                        children: [
                            new TableCell({ children: [new Paragraph({ text: "No.", alignment: AlignmentType.CENTER })] }),
                            new TableCell({ children: [new Paragraph({ text: "Nama", alignment: AlignmentType.CENTER })] }),
                            new TableCell({ children: [new Paragraph({ text: "Tempat/Tanggal Lahir", alignment: AlignmentType.CENTER })] }),
                            new TableCell({ children: [new Paragraph({ text: "NIK", alignment: AlignmentType.CENTER })] }),
                            new TableCell({ children: [new Paragraph({ text: "Hubungan", alignment: AlignmentType.CENTER })] })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ children: [new Paragraph({ text: "{#items}{no}", alignment: AlignmentType.CENTER })] }),
                            new TableCell({ children: [new Paragraph({ text: "{nama}" })] }),
                            new TableCell({ children: [new Paragraph({ text: "{ttl}" })] }),
                            new TableCell({ children: [new Paragraph({ text: "{nik}", alignment: AlignmentType.CENTER })] }),
                            new TableCell({ children: [new Paragraph({ text: "{hubungan}{/items}", alignment: AlignmentType.CENTER })] })
                        ]
                    })
                ]
            }),
            new Paragraph({
                text: "Demikian surat keterangan ini kami buat dan diberikan kepada yang bersangkutan untuk dipergunakan sebagaimana mestinya.",
                alignment: AlignmentType.JUSTIFIED,
                spacing: { before: 200, after: 400 }
            }),
            new Paragraph({
                text: "{kota_surat}, {tanggal_surat}",
                alignment: AlignmentType.RIGHT,
            }),
            new Paragraph({
                text: "{jabatan_kades} {desa_kelurahan}",
                alignment: AlignmentType.RIGHT,
                spacing: { after: 800 }
            }),
            new Paragraph({
                children: [new TextRun({ text: "{nama_kades}", bold: true })],
                alignment: AlignmentType.RIGHT,
            }),
            new Paragraph({
                text: "NIP. {nip_kades}",
                alignment: AlignmentType.RIGHT,
            })
        ]
    }]
});

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync('templates/template.docx', buffer);
    console.log("Template generated successfully.");
});
