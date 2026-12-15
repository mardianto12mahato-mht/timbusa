/* TIMBUSA — Modul Printer Thermal Bluetooth 58mm (ESC/POS 32 kolom)
 * Mendukung:
 * 1. Web Bluetooth (BLE) langsung dari Chrome/Edge Android & Desktop
 * 2. RawBT Android (untuk printer Bluetooth klasik SPP 58mm)
 */
(function (global) {
  'use strict';

  var LEBAR = 32; // standar kertas thermal 58mm (Font A)
  var btDevice = null;
  var btChar = null;

  // Daftar UUID GATT layanan printer thermal BLE populer (Eppos, Blueprint, Panda, BellaV, Gprinter, RPP02N, MPT-II)
  var SERVICE_UUIDS = [
    '000018f0-0000-1000-8000-00805f9b34fb',
    '49535343-fe7d-4ae5-8fa9-9fafd205e455',
    '0000ff00-0000-1000-8000-00805f9b34fb',
    '0000ffe0-0000-1000-8000-00805f9b34fb',
    'e7810a71-73ae-499d-8c15-faa9aef0c3f2',
    '0000ae30-0000-1000-8000-00805f9b34fb'
  ];

  function bersihAscii(s) {
    return String(s == null ? '' : s)
      .replace(/[—–]/g, '-')
      .replace(/[·•]/g, '-')
      .replace(/[‘’]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[^\x20-\x7E\n]/g, '');
  }

  function ulang(ch, n) {
    var out = '';
    for (var i = 0; i < n; i++) out += ch;
    return out;
  }

  function garis(ch) { return ulang(ch || '-', LEBAR) + '\n'; }

  function rataKiriKanan(kiri, kanan) {
    var k = bersihAscii(kiri), r = bersihAscii(kanan);
    var sisa = LEBAR - k.length - r.length;
    if (sisa >= 1) return k + ulang(' ', sisa) + r + '\n';
    var potong = Math.max(4, LEBAR - r.length - 1);
    return k.slice(0, potong) + ' ' + r + '\n';
  }

  function bungkus(teks) {
    var kata = bersihAscii(teks).split(/\s+/), baris = [], cur = '';
    kata.forEach(function (w) {
      if (!w) return;
      if (!cur) cur = w;
      else if (cur.length + 1 + w.length <= LEBAR) cur += ' ' + w;
      else { baris.push(cur); cur = w; }
    });
    if (cur) baris.push(cur);
    return baris.join('\n') + '\n';
  }

  function keBytes(str) {
    var arr = [];
    for (var i = 0; i < str.length; i++) {
      var code = str.charCodeAt(i);
      arr.push(code < 128 ? code : 63);
    }
    return arr;
  }

  function formatRp(n) { return 'Rp ' + Math.round(Number(n) || 0).toLocaleString('id-ID'); }
  function formatKg(n) { return (Number(n) || 0).toLocaleString('id-ID', { maximumFractionDigits: 2 }) + ' kg'; }

  // Susun byte ESC/POS untuk 1 nota (atau rangkap)
  function bangunEscPos(t, opsi) {
    opsi = opsi || {};
    var usaha = bersihAscii(opsi.namaUsaha || 'TIMBUSA').toUpperCase();
    var alamat = bersihAscii(opsi.alamatUsaha || '');
    var toke = !!opsi.toke && t.total_kotor !== undefined;
    var rangkap = Math.max(1, Math.min(2, Number(opsi.rangkap) || 1));

    var CMD_INIT = [0x1B, 0x40];
    var ALIGN_L = [0x1B, 0x61, 0x00];
    var ALIGN_C = [0x1B, 0x61, 0x01];
    var BOLD_ON = [0x1B, 0x45, 0x01];
    var BOLD_OFF = [0x1B, 0x45, 0x00];
    var SIZE_2X = [0x1D, 0x21, 0x11];
    var SIZE_H2 = [0x1D, 0x21, 0x01];
    var SIZE_N = [0x1D, 0x21, 0x00];
    var CUT_PARTIAL = [0x1D, 0x56, 0x42, 0x00];

    var buf = [];
    function push(a) { for (var i = 0; i < a.length; i++) buf.push(a[i]); }
    function txt(s) { push(keBytes(s)); }

    for (var cp = 1; cp <= rangkap; cp++) {
      push(CMD_INIT);
      push(ALIGN_C);
      push(BOLD_ON);
      push(usaha.length <= 16 ? SIZE_2X : SIZE_H2);
      txt(usaha + '\n');
      push(SIZE_N);
      push(BOLD_OFF);
      if (alamat) txt(bungkus(alamat));
      push(BOLD_ON);
      txt((toke ? 'NOTA PEMBELIAN TBS SAWIT' : 'SLIP TIMBANGAN TBS SAWIT') + '\n');
      if (rangkap > 1) txt((cp === 1 ? '-- LEMBAR PETANI --' : '-- LEMBAR ARSIP RAM --') + '\n');
      push(BOLD_OFF);
      txt(garis('='));

      push(ALIGN_L);
      txt(rataKiriKanan('No.Nota', t.id || '-'));
      txt(rataKiriKanan('Tanggal', (t.tanggal || '-') + ' ' + (t.jam || '')));
      txt(rataKiriKanan('Pemasok', t.pemasok || '-'));
      if (t.kebun) txt(rataKiriKanan('Kebun', t.kebun));
      txt(rataKiriKanan('Plat', t.plat || '-'));
      if (t.pekerja && t.pekerja !== '-') txt(rataKiriKanan('Petugas', t.pekerja));
      txt(garis('-'));

      txt(rataKiriKanan('Bruto', formatKg(t.bruto)));
      txt(rataKiriKanan('Tara', formatKg(t.tara)));
      push(BOLD_ON);
      txt(rataKiriKanan('NETTO', formatKg(t.netto)));
      push(BOLD_OFF);

      if (toke) {
        txt(garis('-'));
        if (t.harga_kg) txt(rataKiriKanan('Harga/kg', formatRp(t.harga_kg)));
        txt(rataKiriKanan('Nilai Kotor', formatRp(t.total_kotor)));
        if (Number(t.potongan) > 0) {
          txt(rataKiriKanan('Pot.Pinjaman', '-' + formatRp(t.potongan)));
        }
        txt(garis('='));
        push(BOLD_ON);
        push(SIZE_H2);
        txt(rataKiriKanan('TOTAL BERSIH', formatRp(t.total_bersih)));
        push(SIZE_N);
        push(BOLD_OFF);
      } else {
        txt(garis('='));
      }

      if (t.catatan) {
        txt(bungkus('Catatan: ' + t.catatan));
        txt(garis('-'));
      }

      push(ALIGN_C);
      txt('Terima kasih\n');
      txt('Dicatat via ' + usaha + '\n');
      txt('\n\n\n');
      push(CUT_PARTIAL);
    }

    return new Uint8Array(buf);
  }

  function tunggu(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function cariCharacteristicTulis(server) {
    return server.getPrimaryServices().then(function (services) {
      var daftar = [];
      services.forEach(function (svc) {
        daftar.push(svc.getCharacteristics().catch(function () { return []; }));
      });
      return Promise.all(daftar).then(function (semua) {
        for (var i = 0; i < semua.length; i++) {
          var chars = semua[i];
          for (var j = 0; j < chars.length; j++) {
            var p = chars[j].properties;
            if (p && (p.writeWithoutResponse || p.write)) return chars[j];
          }
        }
        throw new Error('Karakteristik tulis printer tidak ditemukan. Gunakan tombol RawBT (Android) atau Cetak/PDF.');
      });
    });
  }

  function sambungBluetooth() {
    if (!navigator.bluetooth) {
      return Promise.reject(new Error('Browser ini belum mendukung Web Bluetooth. Gunakan Chrome/Edge atau tombol RawBT (Android).'));
    }
    if (btDevice && btDevice.gatt && btDevice.gatt.connected && btChar) {
      return Promise.resolve(btChar);
    }
    var req = btDevice
      ? Promise.resolve(btDevice)
      : navigator.bluetooth.requestDevice({
          acceptAllDevices: true,
          optionalServices: SERVICE_UUIDS
        });

    return req.then(function (dev) {
      btDevice = dev;
      dev.addEventListener('gattserverdisconnected', function () { btChar = null; });
      return dev.gatt.connect();
    }).then(function (server) {
      return cariCharacteristicTulis(server);
    }).then(function (ch) {
      btChar = ch;
      return ch;
    });
  }

  function kirimKeBluetooth(bytes) {
    return sambungBluetooth().then(function (ch) {
      var CHUNK = 80; // aman untuk sebagian besar printer BLE 58mm
      var p = Promise.resolve();
      for (var i = 0; i < bytes.length; i += CHUNK) {
        (function (potong) {
          p = p.then(function () {
            var tulis = (ch.properties && ch.properties.writeWithoutResponse && ch.writeValueWithoutResponse)
              ? ch.writeValueWithoutResponse(potong)
              : ch.writeValue(potong);
            return tulis.then(function () { return tunggu(25); });
          });
        })(bytes.slice(i, i + CHUNK));
      }
      return p;
    });
  }

  function bytesKeBase64(bytes) {
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function cetakRawBT(t, opsi) {
    var bytes = bangunEscPos(t, opsi);
    var b64 = bytesKeBase64(bytes);
    window.location.href = 'rawbt:base64,' + b64;
  }

  function putusBluetooth() {
    if (btDevice && btDevice.gatt && btDevice.gatt.connected) {
      btDevice.gatt.disconnect();
    }
    btDevice = null;
    btChar = null;
  }

  global.TimbusaPrinter = {
    cetakBluetooth: function (t, opsi) {
      var bytes = bangunEscPos(t, opsi);
      return kirimKeBluetooth(bytes);
    },
    cetakRawBT: cetakRawBT,
    putus: putusBluetooth,
    namaPerangkat: function () { return btDevice ? (btDevice.name || 'Printer Bluetooth') : ''; },
    dukunganWebBT: function () { return !!navigator.bluetooth; }
  };
})(window);
