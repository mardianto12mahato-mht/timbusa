/* TIMBUSA — frontend SPA (vanilla JS). Komentar dalam Bahasa Indonesia. */
(function () {
  'use strict';

  var CFG = window.CONFIG || {};
  var MENU = [
    { id: 'beranda', nama: 'Beranda', roles: ['toke', 'pekerja'], bawah: true },
    { id: 'jadwal', nama: 'Jadwal', roles: ['toke', 'pekerja'], bawah: true },
    { id: 'timbang', nama: 'Timbang', roles: ['toke', 'pekerja'], bawah: true },
    { id: 'pinjaman', nama: 'Pinjaman', roles: ['toke'], bawah: true },
    { id: 'lainnya', nama: 'Lainnya', roles: ['toke'], bawah: true },
    { id: 'laporan', nama: 'Laporan', roles: ['toke'] },
    { id: 'pemasok', nama: 'Pemasok', roles: ['toke'] },
    { id: 'pengguna', nama: 'Pengguna', roles: ['toke'] },
    { id: 'pengaturan', nama: 'Pengaturan', roles: ['toke'] }
  ];
  var LBL_ST = { terjadwal: 'Terjadwal', hadir: 'Hadir', selesai: 'Selesai', batal: 'Batal', aktif: 'Aktif' };

  var S = { token: '', me: null, cache: {}, seq: 0, laporan: [] };
  try {
    S.token = sessionStorage.getItem('tb_token') || '';
    S.me = JSON.parse(sessionStorage.getItem('tb_me') || 'null');
  } catch (e) { /* sessionStorage tidak tersedia */ }

  // ---------- util
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function rp(n) { return 'Rp ' + Math.round(Number(n) || 0).toLocaleString('id-ID'); }
  function kg(n) { return (Number(n) || 0).toLocaleString('id-ID', { maximumFractionDigits: 2 }) + ' kg'; }
  function p2(n) { return n < 10 ? '0' + n : '' + n; }
  function hariIni() { var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function awalBulan() { var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-01'; }
  function tglPanjang(s) { return new Date(s + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
  function sum(list, k) { return list.reduce(function (a, r) { return a + (Number(r[k]) || 0); }, 0); }
  function galat(code, msg) { var e = new Error(msg); e.code = code; return e; }
  function formObj(f) { var o = {}; new FormData(f).forEach(function (v, k) { o[k] = v; }); return o; }
  function parseQ(s) {
    var o = {};
    (s || '').split('&').forEach(function (kv) {
      if (!kv) return;
      var a = kv.split('=');
      o[decodeURIComponent(a[0])] = decodeURIComponent(a[1] || '');
    });
    return o;
  }

  var toastT;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.hidden = true; }, 2200);
  }

  // ---------- API
  function api(aksi, payload) {
    var ctrl = window.AbortController ? new AbortController() : null;
    var batas = setTimeout(function () { if (ctrl) ctrl.abort(); }, 45000);
    return fetch(CFG.GAS_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // WAJIB text/plain agar tidak kena preflight CORS
      body: JSON.stringify({ action: aksi, token: S.token, payload: payload || {} }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      clearTimeout(batas);
      return r.text();
    }, function (e) {
      clearTimeout(batas);
      throw galat('JARINGAN', e && e.name === 'AbortError' ? 'Server lambat. Coba lagi.' : 'Tidak bisa terhubung ke server.');
    }).then(function (txt) {
      var res;
      try { res = JSON.parse(txt); }
      catch (e) { throw galat('JARINGAN', 'Respons server tidak valid. Periksa alamat server di js/config.js.'); }
      if (!res.ok) {
        if (res.error && res.error.code === 'AUTH_REQUIRED') keluar(true);
        throw galat(res.error && res.error.code, res.error ? res.error.message : 'Terjadi kesalahan.');
      }
      return res.data;
    });
  }

  // Baca dengan cache SWR: tampilkan cache seketika, segarkan di latar bila basi.
  function baca(aksi, payload) {
    var key = aksi + '|' + JSON.stringify(payload || {}), c = S.cache[key], now = Date.now();
    if (c && now - c.t < 30000) return Promise.resolve(c.d);
    if (c) {
      api(aksi, payload).then(function (d) {
        var berubah = JSON.stringify(d) !== JSON.stringify(c.d);
        S.cache[key] = { d: d, t: Date.now() };
        if (berubah) go(true);
      }).catch(function () { /* biarkan cache lama */ });
      return Promise.resolve(c.d);
    }
    return api(aksi, payload).then(function (d) { S.cache[key] = { d: d, t: Date.now() }; return d; });
  }

  // ---------- sesi
  function simpanSesi(token, me) {
    S.token = token; S.me = me;
    sessionStorage.setItem('tb_token', token);
    sessionStorage.setItem('tb_me', JSON.stringify(me));
  }
  function keluar(paksa) {
    S.token = ''; S.me = null; S.cache = {};
    sessionStorage.removeItem('tb_token'); sessionStorage.removeItem('tb_me');
    $('#app').hidden = true; $('#login').hidden = false;
    if (paksa) toast('Sesi berakhir. Silakan masuk lagi.');
  }

  // ---------- navigasi & render
  function navigasi(aktif) {
    var ada = MENU.filter(function (m) { return m.roles.indexOf(S.me.peran) >= 0; });
    var link = function (m) {
      return '<a href="#/' + m.id + '"' + (m.id === aktif ? ' class="aktif" aria-current="page"' : '') + '>' + esc(m.nama) + '</a>';
    };
    $('#side').innerHTML = '<div class="brand">TIMBUSA</div>' + ada.map(link).join('');
    $('#bottom').innerHTML = ada.filter(function (m) { return m.bawah; }).map(link).join('');
  }

  function rute() {
    var h = (location.hash || '#/beranda').replace(/^#\/?/, ''), i = h.indexOf('?');
    return { id: (i < 0 ? h : h.slice(0, i)) || 'beranda', q: i < 0 ? {} : parseQ(h.slice(i + 1)) };
  }

  function go(tetapGulir) {
    if (!S.me) return;
    var r = rute(), m = MENU.filter(function (x) { return x.id === r.id; })[0];
    if (!m || m.roles.indexOf(S.me.peran) < 0) { location.hash = '#/beranda'; return; }
    var my = ++S.seq, main = $('#isi');
    navigasi(r.id);
    HAL[r.id](r.q).then(function (html) {
      if (my !== S.seq) return;
      main.innerHTML = html;
      if (!tetapGulir) window.scrollTo(0, 0);
    }).catch(function (e) {
      if (my !== S.seq || e.code === 'AUTH_REQUIRED') return;
      main.innerHTML = '<div class="kartu"><p class="err">' + esc(e.message) + '</p><button class="btn" data-act="segar" type="button">Coba lagi</button></div>';
    });
  }

  function segar() { S.cache = {}; go(true); }

  function mulai() {
    $('#login').hidden = true; $('#app').hidden = false;
    $('#who').textContent = S.me.nama + ' · ' + (S.me.peran === 'toke' ? 'Toke' : 'Pekerja timbangan');
    if (!location.hash) location.hash = '#/beranda';
    go();
  }

  // ---------- komponen HTML
  function kpi(items) {
    return '<div class="kpi-grid">' + items.map(function (x) {
      return '<div class="kartu kpi"><span>' + esc(x[0]) + '</span><b>' + esc(x[1]) + '</b></div>';
    }).join('') + '</div>';
  }

  function listJadwal(list, bisaHadir) {
    if (!list.length) return '<p class="kosong">Belum ada jadwal untuk tanggal ini.</p>';
    return '<ul class="daftar">' + list.map(function (j) {
      var aksi = bisaHadir && j.status === 'terjadwal'
        ? '<button class="btn main" data-act="hadir" data-id="' + esc(j.id) + '" type="button">Hadir</button>' : '';
      return '<li class="kartu baris"><div><b>' + esc(j.pemasok) + '</b><small>' + esc(j.jam) + ' · perkiraan ' + kg(j.perkiraan_kg) + '</small></div>' +
        '<div class="aksi"><span class="badge st-' + esc(j.status) + '">' + esc(LBL_ST[j.status] || j.status) + '</span>' + aksi + '</div></li>';
    }).join('') + '</ul>';
  }

  function listTimbang(list, toke) {
    if (!list.length) return '<p class="kosong">Belum ada timbangan.</p>';
    return '<ul class="daftar">' + list.map(function (t) {
      var detail = toke && t.status !== 'batal'
        ? '<small>Kotor ' + rp(t.total_kotor) + ' · potongan ' + rp(t.potongan) + ' · bersih ' + rp(t.total_bersih) + '</small>' : '';
      var aksi = toke && t.status === 'aktif'
        ? '<button class="btn sm" data-act="batal" data-id="' + esc(t.id) + '" type="button">Batalkan</button>' : '';
      return '<li class="kartu baris"><div><b>' + esc(t.pemasok) + '</b><small>' + esc(t.jam) + ' · ' + esc(t.plat || '-') + '</small>' + detail + '</div>' +
        '<div class="aksi"><b class="netto-kecil">' + kg(t.netto) + '</b><span class="badge st-' + esc(t.status) + '">' + esc(LBL_ST[t.status] || t.status) + '</span>' + aksi + '</div></li>';
    }).join('') + '</ul>';
  }

  function opsiPemasok(list, pilih) {
    return '<option value="">— pilih pemasok —</option>' + list.map(function (p) {
      return '<option value="' + esc(p.id) + '"' + (p.id === pilih ? ' selected' : '') + '>' + esc(p.nama) + '</option>';
    }).join('');
  }

  // ---------- halaman
  var HAL = {};

  HAL.beranda = function () {
    var hari = hariIni(), toke = S.me.peran === 'toke';
    var jobs = [baca('jadwal.list', { tanggal: hari }), baca('timbang.list', { tanggal: hari })];
    if (toke) jobs.push(baca('laporan.ringkas', { dari: hari, sampai: hari }));
    return Promise.all(jobs).then(function (h) {
      var jad = h[0], tim = h[1], lap = h[2];
      var aktif = tim.filter(function (t) { return t.status !== 'batal'; });
      var kartu = toke
        ? kpi([['Total netto hari ini', kg(lap.total.netto)], ['Nilai kotor', rp(lap.total.kotor)], ['Sisa pinjaman petani', rp(lap.sisa_pinjaman)]])
        : kpi([['Timbangan hari ini', aktif.length + ' data'], ['Total netto', kg(sum(aktif, 'netto'))], ['Jadwal hari ini', jad.length + ' petani']]);
      return '<section class="hal"><div class="judul"><h1>Beranda</h1><p class="muted">' + esc(tglPanjang(hari)) + '</p></div>' +
        kartu + '<h2>Jadwal hari ini</h2>' + listJadwal(jad, true) +
        '<h2>Timbangan hari ini</h2>' + listTimbang(aktif.slice(0, 5), toke) + '</section>';
    });
  };

  HAL.jadwal = function (q) {
    var tgl = q.tgl || hariIni(), toke = S.me.peran === 'toke';
    return Promise.all([baca('jadwal.list', { tanggal: tgl }), toke ? baca('pemasok.list', {}) : Promise.resolve([])]).then(function (h) {
      var form = toke ? '<form class="kartu form" data-form="jadwal" novalidate><h2>Tambah jadwal</h2>' +
        '<div class="grid2"><div class="field"><label for="j-tgl">Tanggal</label><input id="j-tgl" type="date" name="tanggal" value="' + esc(tgl) + '" required></div>' +
        '<div class="field"><label for="j-jam">Jam perkiraan</label><input id="j-jam" type="time" name="jam" value="08:00" required></div></div>' +
        '<div class="field"><label for="j-pem">Pemasok</label><select id="j-pem" name="pemasok_id" required>' + opsiPemasok(h[1], '') + '</select></div>' +
        '<div class="grid2"><div class="field"><label for="j-kg">Perkiraan jumlah (kg)</label><input id="j-kg" name="perkiraan_kg" inputmode="decimal"></div>' +
        '<div class="field"><label for="j-cat">Catatan</label><input id="j-cat" name="catatan"></div></div>' +
        '<button class="btn main" type="submit">Simpan jadwal</button></form>' : '';
      return '<section class="hal"><div class="judul"><h1>Jadwal timbang</h1></div>' +
        '<form class="filter" data-form="filter-tgl"><label>Tanggal<input type="date" name="tgl" value="' + esc(tgl) + '"></label>' +
        '<button class="btn" type="submit">Tampilkan</button></form>' +
        form + '<h2>Daftar jadwal</h2>' + listJadwal(h[0], true) + '</section>';
    });
  };

  HAL.timbang = function (q) {
    var tgl = hariIni(), toke = S.me.peran === 'toke';
    return Promise.all([baca('pemasok.list', {}), baca('timbang.list', { tanggal: tgl }), baca('jadwal.list', { tanggal: tgl })]).then(function (h) {
      var jadwal = q.jadwal ? h[2].filter(function (x) { return x.id === q.jadwal; })[0] : null;
      var pilih = jadwal ? jadwal.pemasok_id : (q.pemasok || '');
      return '<section class="hal"><div class="judul"><h1>Timbang</h1><p class="muted">' + esc(tglPanjang(tgl)) + '</p></div>' +
        '<form class="kartu form" data-form="timbang" novalidate>' +
        '<input type="hidden" name="jadwal_id" value="' + esc(jadwal ? jadwal.id : '') + '">' +
        '<div class="field"><label for="t-pem">Pemasok</label><select id="t-pem" name="pemasok_id" required>' + opsiPemasok(h[0], pilih) + '</select></div>' +
        '<div class="field"><label for="t-plat">Plat kendaraan</label><input id="t-plat" name="plat" autocomplete="off" maxlength="12" placeholder="contoh: BM 1234 AB"></div>' +
        '<div class="grid2"><div class="field"><label for="t-bruto">Berat bruto (kg)</label><input id="t-bruto" name="bruto" inputmode="decimal" required></div>' +
        '<div class="field"><label for="t-tara">Berat tara (kg)</label><input id="t-tara" name="tara" inputmode="decimal" required></div></div>' +
        '<div class="netto"><span>Berat netto</span><b id="netto">0 kg</b></div>' +
        '<div class="field"><label for="t-cat">Catatan</label><input id="t-cat" name="catatan"></div>' +
        '<p class="err" id="err-timbang" role="alert" hidden></p>' +
        '<button class="btn main besar" type="submit">Simpan timbangan</button></form>' +
        '<h2>Timbangan hari ini</h2>' + listTimbang(h[1], toke) + '</section>';
    });
  };

  HAL.pinjaman = function () {
    return Promise.all([baca('pinjaman.list', {}), baca('pemasok.list', {})]).then(function (h) {
      var form = '<form class="kartu form" data-form="pinjaman" novalidate><h2>Catat pinjaman baru</h2>' +
        '<div class="field"><label for="p-pem">Pemasok</label><select id="p-pem" name="pemasok_id" required>' + opsiPemasok(h[1], '') + '</select></div>' +
        '<div class="grid2"><div class="field"><label for="p-jml">Jumlah pinjaman (Rp)</label><input id="p-jml" name="jumlah" inputmode="numeric" required></div>' +
        '<div class="field"><label for="p-cic">Potongan per timbangan (Rp)</label><input id="p-cic" name="cicilan" inputmode="numeric" required></div></div>' +
        '<div class="field"><label for="p-cat">Catatan</label><input id="p-cat" name="catatan"></div>' +
        '<button class="btn main" type="submit">Simpan pinjaman</button></form>';
      var daftar = h[0].length ? '<ul class="daftar">' + h[0].map(function (l) {
        var lunas = Number(l.sisa) <= 0;
        var pct = Number(l.jumlah) > 0 ? Math.max(0, Math.min(100, Math.round((1 - Number(l.sisa) / Number(l.jumlah)) * 100))) : 100;
        return '<li class="kartu"><div class="baris"><div><b>' + esc(l.pemasok) + '</b><small>' + esc(l.tanggal) + ' · potongan ' + rp(l.cicilan) + ' per timbangan</small></div>' +
          '<span class="badge ' + (lunas ? 'st-selesai' : 'st-terjadwal') + '">' + (lunas ? 'Lunas' : 'Berjalan') + '</span></div>' +
          '<div class="progres" role="progressbar" aria-label="Pelunasan ' + esc(l.pemasok) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i></div>' +
          '<small>Sisa ' + rp(l.sisa) + ' dari ' + rp(l.jumlah) + ' (' + pct + '% terlunasi)</small></li>';
      }).join('') + '</ul>' : '<p class="kosong">Belum ada pinjaman.</p>';
      return '<section class="hal"><div class="judul"><h1>Pinjaman petani</h1></div>' + form + '<h2>Daftar pinjaman</h2>' + daftar + '</section>';
    });
  };

  HAL.laporan = function (q) {
    var dari = q.dari || awalBulan(), sampai = q.sampai || hariIni(), cari = q.q || '';
    return Promise.all([
      baca('laporan.ringkas', { dari: dari, sampai: sampai }),
      baca('timbang.list', { dari: dari, sampai: sampai, q: cari, limit: 500 })
    ]).then(function (h) {
      var lap = h[0], rows = h[1];
      S.laporan = rows;
      var maks = Math.max.apply(null, [1].concat(lap.harian.map(function (x) { return x.netto; })));
      var w = 44;
      var grafik = lap.harian.length
        ? '<svg class="grafik" viewBox="0 0 ' + (lap.harian.length * w + 8) + ' 192" role="img" aria-label="Berat netto per hari">' +
          lap.harian.map(function (x, i) {
            var t = Math.max(2, Math.round(x.netto / maks * 150)), xx = i * w + 8;
            return '<rect class="bar" x="' + xx + '" y="' + (170 - t) + '" width="28" height="' + t + '" rx="4"><title>' + esc(x.tanggal) + ': ' + esc(kg(x.netto)) + '</title></rect>' +
              '<text class="sumbu" x="' + (xx + 14) + '" y="186" text-anchor="middle">' + esc(x.tanggal.slice(8)) + '</text>';
          }).join('') + '</svg>'
        : '<p class="kosong">Tidak ada data pada rentang ini.</p>';
      var tabel = rows.length
        ? '<div class="tabel-wrap"><table class="tabel"><thead><tr><th>Tanggal</th><th>Pemasok</th><th>Plat</th><th class="num">Netto</th><th class="num">Nilai kotor</th><th class="num">Potongan</th><th class="num">Bersih</th><th>Status</th></tr></thead><tbody>' +
          rows.map(function (t) {
            return '<tr><td data-label="Tanggal">' + esc(t.tanggal) + '</td><td data-label="Pemasok">' + esc(t.pemasok) + '</td><td data-label="Plat">' + esc(t.plat) + '</td>' +
              '<td class="num" data-label="Netto">' + kg(t.netto) + '</td><td class="num" data-label="Nilai kotor">' + rp(t.total_kotor) + '</td>' +
              '<td class="num" data-label="Potongan">' + rp(t.potongan) + '</td><td class="num" data-label="Bersih">' + rp(t.total_bersih) + '</td>' +
              '<td data-label="Status"><span class="badge st-' + esc(t.status) + '">' + esc(LBL_ST[t.status] || t.status) + '</span></td></tr>';
          }).join('') + '</tbody></table></div>'
        : '<p class="kosong">Tidak ada data.</p>';
      return '<section class="hal"><div class="judul"><h1>Laporan</h1></div>' +
        '<form class="filter" data-form="filter-lap"><label>Dari<input type="date" name="dari" value="' + esc(dari) + '"></label>' +
        '<label>Sampai<input type="date" name="sampai" value="' + esc(sampai) + '"></label>' +
        '<label class="cari">Cari pemasok atau plat<input name="q" value="' + esc(cari) + '"></label>' +
        '<button class="btn" type="submit">Terapkan</button>' +
        '<button class="btn" data-act="csv" type="button">Unduh CSV (Excel)</button></form>' +
        kpi([['Total netto', kg(lap.total.netto)], ['Nilai kotor', rp(lap.total.kotor)], ['Sisa pinjaman', rp(lap.sisa_pinjaman)]]) +
        '<h2>Berat netto per hari</h2>' + grafik + '<h2>Rincian timbangan</h2>' + tabel + '</section>';
    });
  };

  HAL.pemasok = function () {
    return baca('pemasok.list', {}).then(function (list) {
      var form = '<form class="kartu form" data-form="pemasok" novalidate><h2>Tambah pemasok</h2>' +
        '<div class="grid2"><div class="field"><label for="m-nama">Nama</label><input id="m-nama" name="nama" required></div>' +
        '<div class="field"><label for="m-kon">Kontak (WhatsApp)</label><input id="m-kon" name="kontak" inputmode="tel"></div></div>' +
        '<div class="field"><label for="m-keb">Kebun atau asal</label><input id="m-keb" name="kebun"></div>' +
        '<button class="btn main" type="submit">Simpan pemasok</button></form>';
      var daftar = list.length ? '<ul class="daftar">' + list.map(function (p) {
        return '<li class="kartu baris"><div><b>' + esc(p.nama) + '</b><small>' + esc(p.kontak || '-') + ' · ' + esc(p.kebun || '-') + '</small></div></li>';
      }).join('') + '</ul>' : '<p class="kosong">Belum ada pemasok.</p>';
      return '<section class="hal"><div class="judul"><h1>Pemasok</h1></div>' + form + '<h2>Daftar pemasok</h2>' + daftar + '</section>';
    });
  };

  HAL.pengguna = function () {
    return baca('pengguna.list', {}).then(function (list) {
      var form = '<form class="kartu form" data-form="pengguna" novalidate><h2>Tambah pengguna</h2>' +
        '<div class="grid2"><div class="field"><label for="u-nama">Nama</label><input id="u-nama" name="nama" required></div>' +
        '<div class="field"><label for="u-user">Username</label><input id="u-user" name="username" autocomplete="off" required></div></div>' +
        '<div class="grid2"><div class="field"><label for="u-peran">Peran</label><select id="u-peran" name="peran"><option value="pekerja">Pekerja timbangan</option><option value="toke">Toke (admin)</option></select></div>' +
        '<div class="field"><label for="u-pin">PIN (4 sampai 6 angka)</label><input id="u-pin" name="pin" type="password" inputmode="numeric" maxlength="6" required></div></div>' +
        '<button class="btn main" type="submit">Simpan pengguna</button></form>';
      var daftar = list.length ? '<ul class="daftar">' + list.map(function (u) {
        var aktif = u.aktif !== 'TIDAK';
        return '<li class="kartu baris"><div><b>' + esc(u.nama) + '</b><small>@' + esc(u.username) + ' · ' + (u.peran === 'toke' ? 'Toke' : 'Pekerja timbangan') + '</small></div>' +
          '<div class="aksi"><span class="badge ' + (aktif ? 'st-selesai' : 'st-batal') + '">' + (aktif ? 'Aktif' : 'Nonaktif') + '</span>' +
          '<button class="btn sm" data-act="aktif" type="button" data-id="' + esc(u.id) + '" data-nama="' + esc(u.nama) + '" data-username="' + esc(u.username) + '" data-peran="' + esc(u.peran) + '" data-aktif="' + (aktif ? 'YA' : 'TIDAK') + '">' + (aktif ? 'Nonaktifkan' : 'Aktifkan') + '</button></div></li>';
      }).join('') + '</ul>' : '<p class="kosong">Belum ada pengguna.</p>';
      return '<section class="hal"><div class="judul"><h1>Pengguna</h1></div>' + form + '<h2>Daftar pengguna</h2>' + daftar + '</section>';
    });
  };

  HAL.pengaturan = function () {
    return baca('pengaturan.get', {}).then(function (s) {
      return '<section class="hal"><div class="judul"><h1>Pengaturan</h1></div>' +
        '<form class="kartu form" data-form="pengaturan" novalidate><h2>Harga timbangan</h2>' +
        '<div class="field"><label for="s-harga">Harga per kg (Rp)</label><input id="s-harga" name="harga_kg" inputmode="numeric" value="' + esc(s.harga_kg) + '" required></div>' +
        '<p class="muted">Harga ini berlaku untuk timbangan yang disimpan sesudah perubahan.</p>' +
        '<button class="btn main" type="submit">Simpan harga</button></form></section>';
    });
  };

  HAL.lainnya = function () {
    var item = MENU.filter(function (m) { return m.roles.indexOf('toke') >= 0 && !m.bawah; });
    return Promise.resolve('<section class="hal"><div class="judul"><h1>Lainnya</h1></div><ul class="daftar">' +
      item.map(function (m) {
        return '<li><a class="kartu baris" href="#/' + m.id + '" style="text-decoration:none;color:inherit"><b>' + esc(m.nama) + '</b><span aria-hidden="true">›</span></a></li>';
      }).join('') + '</ul><button class="btn" data-act="keluar" type="button">Keluar dari aplikasi</button></section>');
  };

  // ---------- aksi tombol & kirim formulir
  function kirim(f, jalankan, gagal) {
    var tb = f.querySelector('[type=submit]');
    if (tb) tb.disabled = true;
    return Promise.resolve().then(jalankan).catch(function (e) {
      if (gagal) gagal(e); else toast(e.message);
    }).then(function () { if (tb) tb.disabled = false; });
  }

  function tampilErr(el, msg) { el.textContent = msg; el.hidden = !msg; }

  function unduhCsv() {
    var rows = S.laporan || [];
    if (!rows.length) { toast('Tidak ada data untuk diunduh'); return; }
    var kepala = ['Tanggal', 'Jam', 'Pemasok', 'Plat', 'Netto (kg)', 'Nilai kotor', 'Potongan', 'Bersih', 'Status'];
    var baris = rows.map(function (t) {
      return [t.tanggal, t.jam, t.pemasok, t.plat, t.netto, t.total_kotor, t.potongan, t.total_bersih, t.status].map(function (v) {
        return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
      }).join(';');
    });
    var csv = '﻿' + kepala.join(';') + '\n' + baris.join('\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = 'laporan-timbusa-' + hariIni() + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
  }

  var ACT = {
    hadir: function (b) {
      var id = b.getAttribute('data-id');
      api('jadwal.hadir', { id: id }).then(function () {
        S.cache = {};
        location.hash = '#/timbang?jadwal=' + encodeURIComponent(id);
      }).catch(function (e) { toast(e.message); });
    },
    batal: function (b) {
      if (!window.confirm('Batalkan timbangan ini? Potongan pinjaman akan dikembalikan.')) return;
      api('timbang.batal', { id: b.getAttribute('data-id') }).then(function () {
        toast('Timbangan dibatalkan'); segar();
      }).catch(function (e) { toast(e.message); });
    },
    aktif: function (b) {
      var aktifSekarang = b.getAttribute('data-aktif') === 'YA';
      api('pengguna.save', {
        id: b.getAttribute('data-id'), nama: b.getAttribute('data-nama'),
        username: b.getAttribute('data-username'), peran: b.getAttribute('data-peran'),
        aktif: !aktifSekarang
      }).then(function () { toast(aktifSekarang ? 'Pengguna dinonaktifkan' : 'Pengguna diaktifkan'); segar(); })
        .catch(function (e) { toast(e.message); });
    },
    segar: function () { segar(); },
    csv: function () { unduhCsv(); },
    tema: function () {
      var gelap = document.documentElement.getAttribute('data-theme') === 'dark';
      document.documentElement.setAttribute('data-theme', gelap ? 'light' : 'dark');
      try { localStorage.setItem('tb_tema', gelap ? 'light' : 'dark'); } catch (e) { }
    },
    keluar: function () { keluar(false); }
  };

  var FORM = {
    login: function (f) {
      var el = $('#l-err');
      tampilErr(el, '');
      kirim(f, function () {
        var o = formObj(f);
        return api('auth.login', { username: o.username, pin: o.pin }).then(function (d) {
          simpanSesi(d.token, d.me);
          S.cache = {};
          f.reset();
          mulai();
        });
      }, function (e) { tampilErr(el, e.message); });
    },
    jadwal: function (f) {
      kirim(f, function () {
        return api('jadwal.save', formObj(f)).then(function () { toast('Jadwal disimpan'); segar(); });
      });
    },
    timbang: function (f) {
      var o = formObj(f), el = $('#err-timbang'), bruto = Number(o.bruto), tara = Number(o.tara);
      if (!o.pemasok_id) return tampilErr(el, 'Pilih pemasok terlebih dahulu.');
      if (!(bruto > 0)) return tampilErr(el, 'Isi berat bruto dengan angka.');
      if (!(tara >= 0) || bruto <= tara) return tampilErr(el, 'Berat bruto harus lebih besar dari berat tara.');
      tampilErr(el, '');
      kirim(f, function () {
        return api('timbang.save', o).then(function (d) {
          toast('Tersimpan. Netto ' + kg(d.netto));
          location.hash = '#/timbang';
          segar();
        });
      });
    },
    pinjaman: function (f) {
      kirim(f, function () {
        return api('pinjaman.save', formObj(f)).then(function () { toast('Pinjaman dicatat'); segar(); });
      });
    },
    pemasok: function (f) {
      kirim(f, function () {
        return api('pemasok.save', formObj(f)).then(function () { toast('Pemasok disimpan'); segar(); });
      });
    },
    pengguna: function (f) {
      kirim(f, function () {
        return api('pengguna.save', formObj(f)).then(function () { toast('Pengguna disimpan'); f.reset(); segar(); });
      });
    },
    pengaturan: function (f) {
      kirim(f, function () {
        return api('pengaturan.save', formObj(f)).then(function () { toast('Harga disimpan'); segar(); });
      });
    },
    'filter-tgl': function (f) {
      location.hash = '#/jadwal?tgl=' + encodeURIComponent(formObj(f).tgl || hariIni());
    },
    'filter-lap': function (f) {
      var o = formObj(f);
      location.hash = '#/laporan?dari=' + encodeURIComponent(o.dari || awalBulan()) +
        '&sampai=' + encodeURIComponent(o.sampai || hariIni()) + '&q=' + encodeURIComponent(o.q || '');
    }
  };

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (b && ACT[b.getAttribute('data-act')]) ACT[b.getAttribute('data-act')](b);
  });
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('form[data-form]');
    if (!f) return;
    e.preventDefault();
    var nama = f.getAttribute('data-form');
    if (FORM[nama]) FORM[nama](f);
  });
  // Pratinjau netto langsung saat bruto/tara diisi.
  document.addEventListener('input', function (e) {
    var f = e.target.form;
    if (!f || f.getAttribute('data-form') !== 'timbang') return;
    var o = formObj(f), n = Number(o.bruto) - Number(o.tara);
    $('#netto').textContent = (o.bruto && o.tara && n > 0) ? kg(n) : '0 kg';
  });
  window.addEventListener('hashchange', function () { go(false); });

  // ---------- start
  (function init() {
    var t = null;
    try { t = localStorage.getItem('tb_tema'); } catch (e) { }
    if (t) document.documentElement.setAttribute('data-theme', t);

    if (!window.CONFIG) {
      // config.js tidak terbaca: biasanya ada error sintaks atau berkas tidak ditemukan.
      $('#login').hidden = false;
      tampilErr($('#l-err'), 'js/config.js tidak terbaca. Buka Console (F12) untuk melihat baris error, lalu periksa isi config.js.');
      return;
    }
    if (!CFG.GAS_API_URL || /GANTI_DENGAN/.test(CFG.GAS_API_URL)) {
      $('#login').hidden = false;
      tampilErr($('#l-err'), 'Alamat server belum diisi: ganti GANTI_DENGAN_ID_ANDA di js/config.js dengan URL /exec Anda.');
      return;
    }
    // Bangunkan server di latar agar permintaan pertama lebih cepat.
    fetch(CFG.GAS_API_URL + '?ping', { mode: 'no-cors' }).catch(function () { });

    if (S.token && S.me) mulai();
    else $('#login').hidden = false;
  })();
})();
