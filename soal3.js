class Email {
    kirim(penerima, pesan) {
        console.log(`[Email] Ke ${penerima}: ${pesan}`);
    }
}

class SMS {
    kirim(penerima, pesan) {
        let pesanPotong = pesan.length > 20
            ? pesan.slice(0, 20) + "..."
            : pesan;

        console.log(`[SMS] Ke ${penerima}: ${pesanPotong}`);
    }
}

class Push {
    kirim(penerima, pesan) {
        console.log(`[Push] ${penerima} -> ${pesan.toUpperCase()}`);
    }
}

class NotifikasiFactory {
    buat(jenis) {
        jenis = jenis.toLowerCase().trim();

        if (jenis === "email") {
            return new Email();
        } else if (jenis === "sms") {
            return new SMS();
        } else if (jenis === "push") {
            return new Push();
        } else {
            throw new Error(`Jenis notifikasi "${jenis}" tidak dikenal`);
        }
    }
}

// Kode pengujian
const factory = new NotifikasiFactory();

["email", "SMS ", "Push", "push"].forEach(j => {
    factory.buat(j).kirim(
        "andi@mail.com",
        "Tagihan Anda jatuh tempo besok"
    );
});

try {
    factory.buat("fax");
} catch (e) {
    console.log("Error:", e.message);
}

console.log(factory.buat("EMAIL") instanceof Email);
