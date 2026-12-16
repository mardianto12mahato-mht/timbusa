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

  var ICONS = {
    beranda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>',
    jadwal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    timbang: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v17"/><path d="M5 7h14"/><path d="M5 7 2 14a3 3 0 0 0 6 0Z"/><path d="M19 7l-3 7a3 3 0 0 0 6 0Z"/><path d="M8 21h8"/></svg>',
    pinjaman: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/><circle cx="16.5" cy="14.5" r="1.5"/></svg>',
    lainnya: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    laporan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="3" y1="20" x2="21" y2="20"/></svg>',
    pemasok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
    pengguna: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    pengaturan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    printer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    bt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5"/></svg>',
    brand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16c2.5-7.5 8.5-11 16-11-1 7.5-5.5 13-14 14z" fill="rgba(245,158,11,.35)" stroke="#FBBF24"/><path d="M4 20h16" stroke="#FFFFFF" stroke-width="2.2"/></svg>'
  };

  var S = { token: '', me: null, cache: {}, seq: 0, laporan: [], timbangMap: {}, pemasokMap: {}, usaha: { nama: 'TIMBUSA', alamat: '' }, notaAktif: null, rekapMeta: null, installPrompt: null };
  var NAMA_BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  try {
    S.token = sessionStorage.getItem('tb_token') || '';
    S.me = JSON.parse(sessionStorage.getItem('tb_me') || 'null');
    var uSaved = JSON.parse(localStorage.getItem('tb_usaha') || 'null');
    if (uSaved && uSaved.nama) S.usaha = uSaved;
  } catch (e) { /* storage tidak tersedia */ }

  // ---------- util
  function $(s, r) { return (r || document).querySelector(s); }
  function ico(k) { return '<span class="ikon" aria-hidden="true">' + (ICONS[k] || '') + '</span>'; }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function rp(n) { return 'Rp ' + Math.round(Number(n) || 0).toLocaleString('id-ID'); }
  function kg(n) { return (Number(n) || 0).toLocaleString('id-ID', { maximumFractionDigits: 2 }) + ' kg'; }
  function p2(n) { return n < 10 ? '0' + n : '' + n; }
  function hariIni() { var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function jamIni() { var d = new Date(); return p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function awalBulan() { var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-01'; }
  function akhirBulan(y, m) { return new Date(Number(y), Number(m), 0).getDate(); }
  function tglPanjang(s) { return new Date(s + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
  function tglSingkat(s) {
    if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return s || '-';
    var p = s.split('-');
    return p[2] + ' ' + (NAMA_BULAN[Number(p[1]) - 1] || p[1]).slice(0, 3) + ' ' + p[0];
  }
  function sapaan() {
    var j = new Date().getHours();
    if (j < 11) return 'Selamat pagi';
    if (j < 15) return 'Selamat siang';
    if (j < 18) return 'Selamat sore';
    return 'Selamat malam';
  }
  function inisial(nama) {
    var p = String(nama || 'T').trim().split(/\s+/);
    return ((p[0] ? p[0][0] : '') + (p[1] ? p[1][0] : '')).toUpperCase() || 'T';
  }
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

  function setTemaIkon() {
    var gelap = document.documentElement.getAttribute('data-theme') === 'dark';
    var el = $('#ikon-tema');
    if (el) el.innerHTML = gelap ? ICONS.sun : ICONS.moon;
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', gelap ? '#08120E' : '#0D6E4E');
  }

  var toastT;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.hidden = true; }, 2400);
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

  // ---------- Cache SWR persisten (localStorage) + Batch API agar loading APK instan
  var TTL_SEGAR = 45000;
  var TTL_LOKAL = 300000;

  function cacheStoreKey() { return 'tb_swr_v1_' + ((S.me && S.me.id) || 'anon'); }
  function muatCacheLokal() {
    try {
      var raw = localStorage.getItem(cacheStoreKey());
      if (!raw) return;
      var obj = JSON.parse(raw), now = Date.now(), bersih = {};
      Object.keys(obj || {}).forEach(function (k) {
        if (obj[k] && now - obj[k].t < TTL_LOKAL) bersih[k] = obj[k];
      });
      S.cache = bersih;
    } catch (e) { S.cache = {}; }
  }
  function tulisCacheLokal() {
    try {
      var keys = Object.keys(S.cache);
      if (keys.length > 24) {
        keys.sort(function (a, b) { return (S.cache[b].t || 0) - (S.cache[a].t || 0); });
        keys.slice(24).forEach(function (k) { delete S.cache[k]; });
      }
      localStorage.setItem(cacheStoreKey(), JSON.stringify(S.cache));
    } catch (e) { /* abaikan bila penuh */ }
  }
  function hapusCacheLokal() {
    S.cache = {};
    try { localStorage.removeItem(cacheStoreKey()); } catch (e) { }
  }
  function cKey(aksi, payload) { return aksi + '|' + JSON.stringify(payload || {}); }

  function baca(aksi, payload) {
    var key = cKey(aksi, payload), c = S.cache[key], now = Date.now();
    if (c && now - c.t < TTL_SEGAR) return Promise.resolve(c.d);
    if (c) {
      api(aksi, payload).then(function (d) {
        var berubah = JSON.stringify(d) !== JSON.stringify(c.d);
        S.cache[key] = { d: d, t: Date.now() };
        tulisCacheLokal();
        if (berubah) go(true);
      }).catch(function () { /* biarkan cache lama */ });
      return Promise.resolve(c.d);
    }
    return api(aksi, payload).then(function (d) {
      S.cache[key] = { d: d, t: Date.now() };
      tulisCacheLokal();
      return d;
    });
  }

  // Gabungkan banyak aksi baca dalam 1 panggilan HTTP batch ke GAS (pangkas latensi 2-3x!)
  function bacaBanyak(calls) {
    var now = Date.now(), hasil = new Array(calls.length), kurang = [], basi = [];
    calls.forEach(function (c, i) {
      var k = cKey(c[0], c[1]), hit = S.cache[k];
      if (hit) {
        hasil[i] = hit.d;
        if (now - hit.t >= TTL_SEGAR) basi.push({ i: i, k: k, aksi: c[0], payload: c[1] || {}, lama: hit.d });
      } else {
        kurang.push({ i: i, k: k, aksi: c[0], payload: c[1] || {} });
      }
    });

    function jalankanBatch(list) {
      return api('batch', {
        calls: list.map(function (x) { return { action: x.aksi, payload: x.payload }; })
      }).then(function (arr) {
        if (!Array.isArray(arr) || arr.length !== list.length) throw galat('JARINGAN', 'Respons batch tidak sesuai.');
        return arr.map(function (r) {
          if (!r || !r.ok) {
            if (r && r.error && r.error.code === 'AUTH_REQUIRED') keluar(true);
            throw galat(r && r.error && r.error.code, (r && r.error && r.error.message) || 'Gagal memuat data.');
          }
          return r.data;
        });
      });
    }

    if (!kurang.length) {
      if (basi.length) {
        jalankanBatch(basi).then(function (vals) {
          var berubah = false;
          basi.forEach(function (item, idx) {
            if (JSON.stringify(vals[idx]) !== JSON.stringify(item.lama)) berubah = true;
            S.cache[item.k] = { d: vals[idx], t: Date.now() };
          });
          tulisCacheLokal();
          if (berubah) go(true);
        }).catch(function () { });
      }
      return Promise.resolve(hasil);
    }

    var semuaPerlu = kurang.concat(basi);
    return jalankanBatch(semuaPerlu).then(function (vals) {
      semuaPerlu.forEach(function (item, idx) {
        hasil[item.i] = vals[idx];
        S.cache[item.k] = { d: vals[idx], t: Date.now() };
      });
      tulisCacheLokal();
      return hasil;
    });
  }

  // ---------- sesi
  function simpanSesi(token, me) {
    S.token = token; S.me = me;
    sessionStorage.setItem('tb_token', token);
    sessionStorage.setItem('tb_me', JSON.stringify(me));
  }
  function keluar(paksa) {
    hapusCacheLokal();
    S.token = ''; S.me = null;
    sessionStorage.removeItem('tb_token'); sessionStorage.removeItem('tb_me');
    $('#app').hidden = true; $('#login').hidden = false;
    if (paksa) toast('Sesi berakhir. Silakan masuk lagi.');
  }

  // ---------- navigasi & render
  function navigasi(aktif) {
    var ada = MENU.filter(function (m) { return m.roles.indexOf(S.me.peran) >= 0; });
    var link = function (m) {
      return '<a href="#/' + m.id + '"' + (m.id === aktif ? ' class="aktif" aria-current="page"' : '') + '>' +
        ico(m.id) + '<span>' + esc(m.nama) + '</span></a>';
    };
    $('#side').innerHTML =
      '<div class="side-brand"><span class="brand-dot" aria-hidden="true">' + ICONS.brand + '</span>' +
      '<div class="side-brand-txt"><strong>TIMBUSA</strong><small>Timbangan Buah Sawit</small></div></div>' +
      ada.map(link).join('');
    $('#bottom').innerHTML = ada.filter(function (m) { return m.bawah; }).map(link).join('');
  }

  function skeletonHtml() {
    return '<div class="skel-wrap" aria-busy="true" aria-label="Memuat data">' +
      '<div class="skel hero-s"></div>' +
      '<div class="kpi-grid"><div class="skel kpi-s"></div><div class="skel kpi-s"></div><div class="skel kpi-s"></div></div>' +
      '<div class="skel baris-s"></div><div class="skel baris-s"></div></div>';
  }

  function rute() {
    var h = (location.hash || '#/beranda').replace(/^#\/?/, ''), i = h.indexOf('?');
    return { id: (i < 0 ? h : h.slice(0, i)) || 'beranda', q: i < 0 ? {} : parseQ(h.slice(i + 1)) };
  }

  function go(tetapGulir) {
    if (!S.me) return;
    var r = rute(), m = MENU.filter(function (x) { return x.id === r.id; })[0];
    if (!m || m.roles.indexOf(S.me.peran) < 0) { location.hash = '#/beranda'; return; }
    var my = ++S.seq, main = $('#isi'), selesai = false;
    navigasi(r.id);
    if (!tetapGulir) {
      setTimeout(function () {
        if (!selesai && my === S.seq) main.innerHTML = skeletonHtml();
      }, 90);
    }
    HAL[r.id](r.q).then(function (html) {
      selesai = true;
      if (my !== S.seq) return;
      main.innerHTML = html;
      if (!tetapGulir) window.scrollTo(0, 0);
    }).catch(function (e) {
      selesai = true;
      if (my !== S.seq || e.code === 'AUTH_REQUIRED') return;
      main.innerHTML = '<div class="kartu"><p class="err">' + esc(e.message) + '</p><button class="btn main" data-act="segar" type="button">' + ico('refresh') + 'Coba lagi</button></div>';
    });
  }

  function segar() { hapusCacheLokal(); go(true); }

  function simpanUsaha(nama, alamat) {
    S.usaha = { nama: String(nama || 'TIMBUSA').trim() || 'TIMBUSA', alamat: String(alamat || '').trim() };
    try { localStorage.setItem('tb_usaha', JSON.stringify(S.usaha)); } catch (e) { }
  }

  function formatWaNomor(raw) {
    var d = String(raw || '').replace(/\D/g, '');
    if (d.length < 9) return '';
    if (d.indexOf('0') === 0) return '62' + d.slice(1);
    if (d.indexOf('8') === 0) return '62' + d;
    return d;
  }

  function cariKontak(t) {
    if (t.kontak) return t.kontak;
    var p = S.pemasokMap[t.pemasok_id];
    return p ? (p.kontak || '') : '';
  }

  function teksNotaWa(t) {
    var toke = S.me && S.me.peran === 'toke' && t.total_kotor !== undefined;
    var usaha = (S.usaha && S.usaha.nama) || 'TIMBUSA';
    var alamat = (S.usaha && S.usaha.alamat) || '';
    var baris = [
      '*' + usaha.toUpperCase() + '*'
    ];
    if (alamat) baris.push(alamat);
    baris.push(toke ? '_NOTA PEMBELIAN TBS SAWIT_' : '_SLIP TIMBANGAN TBS SAWIT_');
    baris.push('--------------------------------');
    baris.push('No. Nota : ' + t.id);
    baris.push('Tanggal  : ' + t.tanggal + ' ' + (t.jam || ''));
    baris.push('Pemasok  : *' + t.pemasok + '*');
    if (t.kebun) baris.push('Kebun    : ' + t.kebun);
    baris.push('Plat     : ' + (t.plat || '-'));
    if (t.pekerja && t.pekerja !== '-') baris.push('Petugas  : ' + t.pekerja);
    baris.push('--------------------------------');
    baris.push('Bruto    : ' + kg(t.bruto));
    baris.push('Tara     : ' + kg(t.tara));
    baris.push('*Netto   : ' + kg(t.netto) + '*');
    if (toke) {
      baris.push('--------------------------------');
      if (t.harga_kg) baris.push('Harga/kg : ' + rp(t.harga_kg));
      baris.push('Nilai    : ' + rp(t.total_kotor));
      if (Number(t.potongan) > 0) baris.push('Potongan : -' + rp(t.potongan));
      baris.push('*TOTAL BERSIH : ' + rp(t.total_bersih) + '*');
    }
    if (t.catatan) {
      baris.push('--------------------------------');
      baris.push('Catatan  : ' + t.catatan);
    }
    baris.push('--------------------------------');
    baris.push('_Nota elektronik sah dicatat melalui ' + usaha + '._');
    return baris.join('\n');
  }

  function urlWaNota(t) {
    var nomor = formatWaNomor(cariKontak(t));
    var pesan = encodeURIComponent(teksNotaWa(t));
    return nomor ? ('https://wa.me/' + nomor + '?text=' + pesan) : ('https://wa.me/?text=' + pesan);
  }

  function bukaNota(id) {
    var t = S.timbangMap[id];
    if (!t) { toast('Data timbangan tidak ditemukan.'); return; }
    S.notaAktif = t;
    var toke = S.me && S.me.peran === 'toke' && t.total_kotor !== undefined;
    var usaha = (S.usaha && S.usaha.nama) || 'TIMBUSA';
    var alamat = (S.usaha && S.usaha.alamat) || '';
    var nomor = formatWaNomor(cariKontak(t));

    var barisUang = toke
      ? '<hr class="nota-garis">' +
        '<div class="nota-baris-list">' +
        (t.harga_kg ? '<div class="nota-row"><span>Harga per kg</span><b>' + rp(t.harga_kg) + '</b></div>' : '') +
        '<div class="nota-row"><span>Nilai kotor</span><b>' + rp(t.total_kotor) + '</b></div>' +
        '<div class="nota-row"><span>Potongan pinjaman</span><b>' + (Number(t.potongan) > 0 ? '-' + rp(t.potongan) : 'Rp 0') + '</b></div>' +
        '</div>' +
        '<div class="nota-total"><span>Total Bersih</span><b>' + rp(t.total_bersih) + '</b></div>'
      : '<div class="nota-total"><span>Berat Netto</span><b>' + kg(t.netto) + '</b></div>';

    $('#nota-isi').innerHTML =
      '<div class="nota-kertas">' +
        '<div class="nota-kop">' +
          '<h3>' + esc(usaha) + '</h3>' +
          (alamat ? '<p>' + esc(alamat) + '</p>' : '') +
          '<span class="nota-jenis">' + (toke ? 'Nota Pembelian TBS' : 'Slip Timbangan TBS') + '</span>' +
        '</div>' +
        '<div class="nota-baris-list">' +
          '<div class="nota-row"><span>No. Nota</span><b>' + esc(t.id) + '</b></div>' +
          '<div class="nota-row"><span>Tanggal / Jam</span><b>' + esc(t.tanggal) + ' · ' + esc(t.jam || '-') + '</b></div>' +
          '<div class="nota-row"><span>Pemasok</span><b>' + esc(t.pemasok) + '</b></div>' +
          (t.kebun ? '<div class="nota-row"><span>Kebun / Asal</span><b>' + esc(t.kebun) + '</b></div>' : '') +
          '<div class="nota-row"><span>Plat Kendaraan</span><b>' + esc(t.plat || '-') + '</b></div>' +
          (t.pekerja && t.pekerja !== '-' ? '<div class="nota-row"><span>Tukang Timbang</span><b>' + esc(t.pekerja) + '</b></div>' : '') +
        '</div>' +
        '<hr class="nota-garis">' +
        '<div class="nota-baris-list">' +
          '<div class="nota-row"><span>Berat Bruto</span><b>' + kg(t.bruto) + '</b></div>' +
          '<div class="nota-row"><span>Berat Tara</span><b>' + kg(t.tara) + '</b></div>' +
          '<div class="nota-row"><span>Berat Netto</span><strong>' + kg(t.netto) + '</strong></div>' +
        '</div>' +
        barisUang +
        (t.catatan ? '<div class="nota-baris-list"><div class="nota-row"><span>Catatan</span><b>' + esc(t.catatan) + '</b></div></div>' : '') +
        '<div class="nota-catatan">Dokumen elektronik sah dicatat pada ' + esc(t.tanggal) + ' via ' + esc(usaha) + '.' +
          (nomor ? '' : '<br>Info: Nomor WA pemasok belum diisi di menu Pemasok (tetap bisa pilih kontak langsung di WA).') +
        '</div>' +
      '</div>';

    var btNama = window.TimbusaPrinter ? window.TimbusaPrinter.namaPerangkat() : '';
    var rangkapSaved = '1';
    try { rangkapSaved = localStorage.getItem('tb_rangkap') || '1'; } catch (e) { }

    $('#nota-aksi').innerHTML =
      '<div class="nota-opsi-bar">' +
        '<label for="nota-rangkap">Rangkap 58mm:' +
          '<select id="nota-rangkap">' +
            '<option value="1"' + (rangkapSaved === '1' ? ' selected' : '') + '>1 Lembar</option>' +
            '<option value="2"' + (rangkapSaved === '2' ? ' selected' : '') + '>2 Lembar (Petani + Arsip)</option>' +
          '</select>' +
        '</label>' +
        '<span>' + (btNama ? ('BT: ' + esc(btNama)) : 'Thermal 58mm siap') + '</span>' +
      '</div>' +
      '<div class="nota-btn-grid">' +
        '<a class="btn wa penuh" href="' + esc(urlWaNota(t)) + '" target="_blank" rel="noopener">' + ico('wa') + 'Kirim ke WhatsApp</a>' +
        '<button class="btn main" data-act="print-bt" type="button">' + ico('bt') + 'Print 58mm (BT)</button>' +
        '<button class="btn" data-act="print-rawbt" type="button">' + ico('printer') + 'RawBT (Android)</button>' +
        '<button class="btn" data-act="cetak-nota" type="button">' + ico('printer') + 'Cetak / PDF</button>' +
        '<button class="btn" data-act="salin-nota" type="button">' + ico('copy') + 'Salin Teks</button>' +
      '</div>';

    $('#nota-judul').textContent = 'Pratinjau Nota Timbangan';
    var kotak = $('.modal-kotak', $('#modal-nota'));
    if (kotak) kotak.classList.remove('lebar');
    $('#modal-nota').hidden = false;
  }

  function hitungHargaRow(t) {
    var h = Number(t.harga_kg) || 0;
    if (h > 0) return h;
    var n = Number(t.netto) || 0;
    return n > 0 ? Math.round((Number(t.total_kotor) || 0) / n) : 0;
  }

  function bangunBarisRekap(rows) {
    return (rows || [])
      .filter(function (t) { return t.status !== 'batal'; })
      .slice()
      .sort(function (a, b) { return (String(a.tanggal) + String(a.jam || '')).localeCompare(String(b.tanggal) + String(b.jam || '')); })
      .map(function (t, idx) {
        return {
          no: idx + 1,
          tanggal: t.tanggal || '-',
          berat: Number(t.netto) || 0,
          harga: hitungHargaRow(t),
          nominal: Number(t.total_kotor) || 0,
          potongan: Number(t.potongan) || 0,
          bersih: Number(t.total_bersih) || 0
        };
      });
  }

  function teksRekapWa(meta, item) {
    var usaha = (S.usaha && S.usaha.nama) || 'TIMBUSA';
    var totBerat = sum(item, 'berat');
    var totNom = sum(item, 'nominal');
    var garis = ['*' + usaha.toUpperCase() + '*', '_REKAP TIMBANGAN TBS SAWIT_', '--------------------------------'];
    garis.push('Periode : ' + meta.label);
    if (meta.pemasokNama) garis.push('Pemasok : ' + meta.pemasokNama);
    garis.push('Jumlah  : ' + item.length + ' timbangan');
    garis.push('--------------------------------');
    item.slice(0, 30).forEach(function (r) {
      garis.push(r.no + '. ' + r.tanggal + ' | ' + kg(r.berat) + ' x ' + rp(r.harga) + ' = *' + rp(r.nominal) + '*');
    });
    if (item.length > 30) garis.push('... dan ' + (item.length - 30) + ' baris lainnya (lihat PDF/CSV)');
    garis.push('--------------------------------');
    garis.push('*TOTAL BERAT   : ' + kg(totBerat) + '*');
    garis.push('*TOTAL NOMINAL : ' + rp(totNom) + '*');
    return garis.join('\n');
  }

  function bukaCetakRekap() {
    var meta = S.rekapMeta;
    if (!meta) { toast('Buka halaman Laporan terlebih dahulu.'); return; }
    var item = bangunBarisRekap(meta.rows);
    if (!item.length) { toast('Tidak ada data timbangan aktif pada periode ini.'); return; }

    var usaha = (S.usaha && S.usaha.nama) || 'TIMBUSA';
    var alamat = (S.usaha && S.usaha.alamat) || '';
    var totBerat = sum(item, 'berat');
    var totNom = sum(item, 'nominal');
    var totPot = sum(item, 'potongan');
    var totBersih = sum(item, 'bersih');

    var isiTabel = item.map(function (r) {
      return '<tr>' +
        '<td class="tengah">' + r.no + '</td>' +
        '<td class="tengah">' + esc(r.tanggal) + '</td>' +
        '<td class="kanan">' + kg(r.berat) + '</td>' +
        '<td class="kanan">' + rp(r.harga) + '</td>' +
        '<td class="kanan"><b>' + rp(r.nominal) + '</b></td>' +
      '</tr>';
    }).join('');

    var catatanPot = totPot > 0
      ? '<div class="rekap-meta" style="border-bottom:0;padding-bottom:0"><span>Total Potongan Pinjaman: <b>' + rp(totPot) + '</b></span><span>Total Bersih Diterima: <b>' + rp(totBersih) + '</b></span></div>'
      : '';

    $('#nota-judul').textContent = 'Cetak Rekap Timbangan (5 Kolom)';
    var kotak = $('.modal-kotak', $('#modal-nota'));
    if (kotak) kotak.classList.add('lebar');

    $('#nota-isi').innerHTML =
      '<div class="rekap-kertas">' +
        '<div class="nota-kop">' +
          '<h3>' + esc(usaha) + '</h3>' +
          (alamat ? '<p>' + esc(alamat) + '</p>' : '') +
          '<span class="nota-jenis">Rekapitulasi Timbangan TBS Sawit</span>' +
        '</div>' +
        '<div class="rekap-meta">' +
          '<span>Periode: <b>' + esc(meta.label) + '</b></span>' +
          '<span>Pemasok: <b>' + esc(meta.pemasokNama || 'Semua Pemasok') + '</b></span>' +
          '<span>Dicetak: <b>' + esc(hariIni()) + ' ' + esc(jamIni()) + '</b></span>' +
        '</div>' +
        '<div class="rekap-tabel-wrap"><table class="rekap-tabel">' +
          '<thead><tr>' +
            '<th style="width:66px">No. Urut</th>' +
            '<th>Tanggal</th>' +
            '<th class="kanan">Berat Timbangan</th>' +
            '<th class="kanan">Harga per kg</th>' +
            '<th class="kanan">Total Nominal</th>' +
          '</tr></thead>' +
          '<tbody>' + isiTabel + '</tbody>' +
          '<tfoot><tr>' +
            '<td colspan="2" class="tengah">TOTAL (' + item.length + ' DATA)</td>' +
            '<td class="kanan">' + kg(totBerat) + '</td>' +
            '<td class="kanan">—</td>' +
            '<td class="kanan">' + rp(totNom) + '</td>' +
          '</tr></tfoot>' +
        '</table></div>' +
        catatanPot +
        '<div class="rekap-ttd">' +
          '<div><div>Pemilik / Toke,</div><div class="rekap-ttd-garis">' + esc(S.me ? S.me.nama : 'Toke') + '</div></div>' +
          '<div><div>Penerima / Petani,</div><div class="rekap-ttd-garis">' + esc(meta.pemasokNama || '........................') + '</div></div>' +
        '</div>' +
      '</div>';

    var waUrl = 'https://wa.me/?text=' + encodeURIComponent(teksRekapWa(meta, item));
    $('#nota-aksi').innerHTML =
      '<div class="nota-btn-grid">' +
        '<button class="btn main penuh" data-act="cetak-nota" type="button">' + ico('printer') + 'Cetak / Simpan PDF Rekap</button>' +
        '<a class="btn wa" href="' + esc(waUrl) + '" target="_blank" rel="noopener">' + ico('wa') + 'Kirim Rekap WA</a>' +
        '<button class="btn" data-act="csv-rekap" type="button">' + ico('download') + 'Unduh CSV Rekap</button>' +
      '</div>';

    $('#modal-nota').hidden = false;
  }

  function tutupNota() {
    $('#modal-nota').hidden = true;
    S.notaAktif = null;
  }

  function mulai() {
    $('#login').hidden = true; $('#app').hidden = false;
    $('#who').textContent = S.me.nama + ' · ' + (S.me.peran === 'toke' ? 'Toke' : 'Tukang Timbang');
    var av = $('#avatar');
    if (av) av.textContent = inisial(S.me.nama);
    muatCacheLokal();
    // Gabungkan boot + daftar pemasok dalam 1 panggilan batch latar belakang
    bacaBanyak([['auth.boot', {}], ['pemasok.list', {}]]).then(function (h) {
      if (h[0] && h[0].nama_usaha) simpanUsaha(h[0].nama_usaha, h[0].alamat_usaha || '');
      (h[1] || []).forEach(function (p) { S.pemasokMap[p.id] = p; });
    }).catch(function () { });
    if (!location.hash) location.hash = '#/beranda';
    go();
  }

  // ---------- komponen HTML
  function kpi(items) {
    return '<div class="kpi-grid">' + items.map(function (x) {
      var ic = x[2] || 'timbang';
      var nada = x[3] ? ' ' + x[3] : '';
      return '<div class="kartu kpi' + nada + '">' +
        '<div class="kpi-ico" aria-hidden="true">' + (ICONS[ic] || '') + '</div>' +
        '<div class="kpi-isi"><span>' + esc(x[0]) + '</span><b>' + esc(x[1]) + '</b></div></div>';
    }).join('') + '</div>';
  }

  function bagianHead(judul, jumlah) {
    var pill = jumlah != null ? '<span class="hitung-pill">' + esc(jumlah) + '</span>' : '';
    return '<div class="bagian-head"><h2>' + esc(judul) + pill + '</h2></div>';
  }

  function kosongBox(teks) {
    return '<div class="kosong-box">' + ico('inbox') + '<p>' + esc(teks) + '</p></div>';
  }

  function listJadwal(list, bisaHadir) {
    if (!list.length) return kosongBox('Belum ada jadwal untuk tanggal ini.');
    return '<ul class="daftar">' + list.map(function (j) {
      var aksi = bisaHadir && j.status === 'terjadwal'
        ? '<button class="btn main sm" data-act="hadir" data-id="' + esc(j.id) + '" type="button">Hadir &amp; Timbang</button>' : '';
      return '<li class="kartu baris"><div><b>' + esc(j.pemasok) + '</b>' +
        '<div class="meta-sub"><span>' + esc(j.jam) + '</span><span>·</span><span>Perkiraan ' + kg(j.perkiraan_kg) + '</span></div></div>' +
        '<div class="aksi"><span class="badge st-' + esc(j.status) + '">' + esc(LBL_ST[j.status] || j.status) + '</span>' + aksi + '</div></li>';
    }).join('') + '</ul>';
  }

  function listTimbang(list, toke) {
    if (!list.length) return kosongBox('Belum ada data timbangan.');
    return '<ul class="daftar">' + list.map(function (t) {
      S.timbangMap[t.id] = t;
      var detail = toke && t.status !== 'batal'
        ? '<div class="rincian-uang">Kotor ' + rp(t.total_kotor) + ' · Potongan ' + rp(t.potongan) + ' · Bersih <strong>' + rp(t.total_bersih) + '</strong></div>' : '';
      var tombolNota = t.status !== 'batal'
        ? '<button class="btn sm wa" data-act="wa-nota" data-id="' + esc(t.id) + '" type="button">' + ico('wa') + 'Nota WA</button>' +
          '<button class="btn sm" data-act="buka-nota" data-id="' + esc(t.id) + '" type="button">' + ico('printer') + 'Cetak / PDF</button>'
        : '';
      var aksi = toke && t.status === 'aktif'
        ? '<button class="btn sm bahaya" data-act="batal" data-id="' + esc(t.id) + '" type="button">Batalkan</button>' : '';
      var petugas = t.pekerja && t.pekerja !== '-'
        ? '<span class="petugas-chip">Petugas: ' + esc(t.pekerja) + '</span>' : '';
      return '<li class="kartu baris"><div><b>' + esc(t.pemasok) + '</b>' +
        '<div class="meta-sub"><span>' + esc(t.jam) + '</span><span>·</span><span>Plat ' + esc(t.plat || '-') + '</span>' + petugas + '</div>' + detail + '</div>' +
        '<div class="aksi"><b class="netto-kecil">' + kg(t.netto) + '</b><span class="badge st-' + esc(t.status) + '">' + esc(LBL_ST[t.status] || t.status) + '</span>' + tombolNota + aksi + '</div></li>';
    }).join('') + '</ul>';
  }

  function opsiPemasok(list, pilih) {
    (list || []).forEach(function (p) { S.pemasokMap[p.id] = p; });
    return '<option value="">— pilih pemasok —</option>' + list.map(function (p) {
      return '<option value="' + esc(p.id) + '"' + (p.id === pilih ? ' selected' : '') + '>' + esc(p.nama) + '</option>';
    }).join('');
  }

  // ---------- halaman
  var HAL = {};

  HAL.beranda = function () {
    var hari = hariIni(), toke = S.me.peran === 'toke';
    var calls = [['jadwal.list', { tanggal: hari }], ['timbang.list', { tanggal: hari }]];
    if (toke) calls.push(['laporan.ringkas', { dari: hari, sampai: hari }]);
    return bacaBanyak(calls).then(function (h) {
      var jad = h[0], tim = h[1], lap = h[2];
      var aktif = tim.filter(function (t) { return t.status !== 'batal'; });
      var kartu = toke
        ? kpi([
            ['Total netto hari ini', kg(lap.total.netto), 'timbang', 'nada-utama'],
            ['Nilai kotor hari ini', rp(lap.total.kotor), 'pinjaman', 'nada-emas'],
            ['Sisa pinjaman petani', rp(lap.sisa_pinjaman), 'laporan', 'nada-ok']
          ])
        : kpi([
            ['Total netto hari ini', kg(sum(aktif, 'netto')), 'timbang', 'nada-utama'],
            ['Timbangan tercatat', aktif.length + ' data', 'laporan', 'nada-ok'],
            ['Jadwal hari ini', jad.length + ' petani', 'jadwal', 'nada-emas']
          ]);
      var hero = '<div class="hero"><div class="hero-kiri">' +
        '<span class="hero-tag">' + (toke ? 'Panel Toke' : 'Panel Tukang Timbang') + '</span>' +
        '<h1>' + esc(sapaan()) + ', ' + esc(S.me.nama) + '</h1>' +
        '<p class="hero-tgl">' + esc(tglPanjang(hari)) + '</p></div>' +
        '<div class="hero-aksi">' +
        '<a class="btn emas" href="#/timbang">' + ico('plus') + 'Catat Timbang</a>' +
        '<button class="btn ghost-hero" data-act="segar" type="button">' + ico('refresh') + 'Segarkan</button>' +
        '</div></div>';
      var notif = (toke && lap && lap.menunggu_akun > 0)
        ? '<div class="notif-banner"><div class="notif-banner-isi">' + ico('pengguna') +
          '<div><strong>' + esc(lap.menunggu_akun) + ' pendaftaran Tukang Timbang menunggu persetujuan</strong>' +
          '<small>Setujui agar petugas tersebut bisa mulai masuk dan mencatat timbangan.</small></div></div>' +
          '<a class="btn main sm" href="#/pengguna">Tinjau Akun</a></div>'
        : '';
      return '<section class="hal">' + hero + notif + kartu +
        bagianHead('Jadwal hari ini', jad.length) + listJadwal(jad, true) +
        bagianHead('Timbangan terbaru', aktif.length) + listTimbang(aktif.slice(0, 5), toke) + '</section>';
    });
  };

  HAL.jadwal = function (q) {
    var tgl = q.tgl || hariIni(), toke = S.me.peran === 'toke';
    var calls = [['jadwal.list', { tanggal: tgl }]];
    if (toke) calls.push(['pemasok.list', {}]);
    return bacaBanyak(calls).then(function (h) {
      var daftarPem = h[1] || [];
      var form = toke ? '<form class="kartu form" data-form="jadwal" novalidate>' +
        '<div class="form-head">' + ico('jadwal') + '<h2>Tambah jadwal timbang</h2></div>' +
        '<div class="grid2"><div class="field"><label for="j-tgl">Tanggal</label><input id="j-tgl" type="date" name="tanggal" value="' + esc(tgl) + '" required></div>' +
        '<div class="field"><label for="j-jam">Jam perkiraan</label><input id="j-jam" type="time" name="jam" value="08:00" required></div></div>' +
        '<div class="field"><label for="j-pem">Pemasok</label><select id="j-pem" name="pemasok_id" required>' + opsiPemasok(daftarPem, '') + '</select></div>' +
        '<div class="grid2"><div class="field"><label for="j-kg">Perkiraan jumlah (kg)</label><input id="j-kg" name="perkiraan_kg" inputmode="decimal" placeholder="contoh: 1500"></div>' +
        '<div class="field"><label for="j-cat">Catatan</label><input id="j-cat" name="catatan" placeholder="Opsional"></div></div>' +
        '<button class="btn main" type="submit">' + ico('plus') + 'Simpan jadwal</button></form>' : '';
      return '<section class="hal"><div class="judul"><div class="judul-teks"><h1>Jadwal Timbang</h1><p class="muted">' + esc(tglPanjang(tgl)) + '</p></div></div>' +
        '<form class="kartu filter" data-form="filter-tgl"><label>Pilih tanggal<input type="date" name="tgl" value="' + esc(tgl) + '"></label>' +
        '<button class="btn main" type="submit">Tampilkan</button></form>' +
        form + bagianHead('Daftar jadwal', h[0].length) + listJadwal(h[0], true) + '</section>';
    });
  };

  HAL.timbang = function (q) {
    var tgl = hariIni(), toke = S.me.peran === 'toke';
    return bacaBanyak([['pemasok.list', {}], ['timbang.list', { tanggal: tgl }], ['jadwal.list', { tanggal: tgl }]]).then(function (h) {
      var jadwal = q.jadwal ? h[2].filter(function (x) { return x.id === q.jadwal; })[0] : null;
      var pilih = jadwal ? jadwal.pemasok_id : (q.pemasok || '');
      return '<section class="hal"><div class="judul"><div class="judul-teks"><h1>Catat Timbangan</h1><p class="muted">' + esc(tglPanjang(tgl)) + '</p></div></div>' +
        '<form class="kartu form" data-form="timbang" novalidate>' +
        '<input type="hidden" name="jadwal_id" value="' + esc(jadwal ? jadwal.id : '') + '">' +
        '<div class="field"><label for="t-pem">Pemasok</label><select id="t-pem" name="pemasok_id" required>' + opsiPemasok(h[0], pilih) + '</select></div>' +
        '<div class="grid2"><div class="field"><label for="t-plat">Plat kendaraan</label><input id="t-plat" name="plat" autocomplete="off" maxlength="12" placeholder="contoh: BM 1234 AB"></div>' +
        '<div class="field"><label for="t-jam">Jam penimbangan (otomatis jam sekarang)</label><input id="t-jam" type="time" name="jam" value="' + esc(jamIni()) + '" required></div></div>' +
        '<div class="grid2"><div class="field"><label for="t-bruto">Berat bruto (kg)</label><input id="t-bruto" name="bruto" inputmode="decimal" placeholder="0" required></div>' +
        '<div class="field"><label for="t-tara">Berat tara (kg)</label><input id="t-tara" name="tara" inputmode="decimal" placeholder="0" required></div></div>' +
        '<div class="netto"><div class="netto-lbl"><span>Berat Netto</span><small>Bruto dikurangi Tara</small></div><b id="netto">0 kg</b></div>' +
        '<div class="field"><label for="t-cat">Catatan</label><input id="t-cat" name="catatan" placeholder="Opsional (misal: buah bagus / potongan air)"></div>' +
        '<p class="err" id="err-timbang" role="alert" hidden></p>' +
        '<button class="btn main besar" type="submit">' + ico('timbang') + 'Simpan Timbangan</button></form>' +
        bagianHead('Timbangan hari ini', h[1].length) + listTimbang(h[1], toke) + '</section>';
    });
  };

  HAL.pinjaman = function () {
    return bacaBanyak([['pinjaman.list', {}], ['pemasok.list', {}]]).then(function (h) {
      var form = '<form class="kartu form" data-form="pinjaman" novalidate>' +
        '<div class="form-head">' + ico('pinjaman') + '<h2>Catat pinjaman baru</h2></div>' +
        '<div class="field"><label for="p-pem">Pemasok</label><select id="p-pem" name="pemasok_id" required>' + opsiPemasok(h[1], '') + '</select></div>' +
        '<div class="grid2"><div class="field"><label for="p-jml">Jumlah pinjaman (Rp)</label><input id="p-jml" name="jumlah" inputmode="numeric" placeholder="contoh: 2000000" required></div>' +
        '<div class="field"><label for="p-cic">Potongan per timbangan (Rp)</label><input id="p-cic" name="cicilan" inputmode="numeric" placeholder="contoh: 250000" required></div></div>' +
        '<div class="field"><label for="p-cat">Catatan</label><input id="p-cat" name="catatan" placeholder="Opsional"></div>' +
        '<button class="btn main" type="submit">' + ico('plus') + 'Simpan pinjaman</button></form>';
      var daftar = h[0].length ? '<ul class="daftar">' + h[0].map(function (l) {
        var lunas = Number(l.sisa) <= 0;
        var pct = Number(l.jumlah) > 0 ? Math.max(0, Math.min(100, Math.round((1 - Number(l.sisa) / Number(l.jumlah)) * 100))) : 100;
        return '<li class="kartu"><div class="baris"><div><b>' + esc(l.pemasok) + '</b>' +
          '<div class="meta-sub"><span>' + esc(l.tanggal) + '</span><span>·</span><span>Potongan ' + rp(l.cicilan) + ' / timbang</span></div></div>' +
          '<span class="badge ' + (lunas ? 'st-selesai' : 'st-terjadwal') + '">' + (lunas ? 'Lunas' : 'Berjalan') + '</span></div>' +
          '<div class="progres" role="progressbar" aria-label="Pelunasan ' + esc(l.pemasok) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i></div>' +
          '<div class="pinjam-foot"><span>Sisa <b>' + rp(l.sisa) + '</b> dari ' + rp(l.jumlah) + '</span><b>' + pct + '% terlunasi</b></div></li>';
      }).join('') + '</ul>' : kosongBox('Belum ada catatan pinjaman petani.');
      return '<section class="hal"><div class="judul"><div class="judul-teks"><h1>Pinjaman Petani</h1><p class="muted">Pantau pinjaman dan potongan otomatis setiap timbangan.</p></div></div>' +
        form + bagianHead('Daftar pinjaman', h[0].length) + daftar + '</section>';
    });
  };

  function hitungRentangRekap(q) {
    var now = new Date();
    var thSkrg = now.getFullYear(), blnSkrg = p2(now.getMonth() + 1), hrSkrg = now.getDate();
    var mode = q.mode || '30h';
    if (['tanggal', '10h', '15h', '30h'].indexOf(mode) < 0) mode = '30h';

    var tahun = /^\d{4}$/.test(q.tahun || '') ? Number(q.tahun) : (q.dari && /^\d{4}/.test(q.dari) ? Number(q.dari.slice(0, 4)) : thSkrg);
    var bulan = q.bulan || (q.dari && /^\d{4}-\d{2}/.test(q.dari) ? q.dari.slice(5, 7) : blnSkrg);
    if (bulan !== 'ALL' && !/^(0[1-9]|1[0-2])$/.test(bulan)) bulan = blnSkrg;

    var blok = q.blok || (mode === '10h' ? (hrSkrg <= 10 ? '1' : hrSkrg <= 20 ? '2' : '3') : (hrSkrg <= 15 ? '1' : '2'));
    var dari, sampai, label;

    if (mode === 'tanggal') {
      dari = q.dari || hariIni();
      sampai = q.sampai || dari;
      if (q.tahun && /^\d{4}$/.test(q.tahun) && !q.dari) {
        dari = tahun + '-01-01';
        sampai = tahun + '-12-31';
      }
      label = 'Per Tanggal (' + tglSingkat(dari) + (dari === sampai ? '' : ' s/d ' + tglSingkat(sampai)) + ')';
    } else if (mode === '10h') {
      if (bulan === 'ALL') bulan = blnSkrg;
      var ak10 = akhirBulan(tahun, Number(bulan));
      var b10 = (blok === '2' || blok === '3') ? blok : '1';
      var d1 = b10 === '1' ? '01' : (b10 === '2' ? '11' : '21');
      var d2 = b10 === '1' ? '10' : (b10 === '2' ? '20' : p2(ak10));
      dari = tahun + '-' + bulan + '-' + d1;
      sampai = tahun + '-' + bulan + '-' + d2;
      label = 'Per 10 Hari (Tgl ' + d1 + '–' + d2 + ' ' + NAMA_BULAN[Number(bulan) - 1] + ' ' + tahun + ')';
      blok = b10;
    } else if (mode === '15h') {
      if (bulan === 'ALL') bulan = blnSkrg;
      var ak15 = akhirBulan(tahun, Number(bulan));
      var b15 = blok === '2' ? '2' : '1';
      var e1 = b15 === '1' ? '01' : '16';
      var e2 = b15 === '1' ? '15' : p2(ak15);
      dari = tahun + '-' + bulan + '-' + e1;
      sampai = tahun + '-' + bulan + '-' + e2;
      label = 'Per 15 Hari (Tgl ' + e1 + '–' + e2 + ' ' + NAMA_BULAN[Number(bulan) - 1] + ' ' + tahun + ')';
      blok = b15;
    } else {
      if (bulan === 'ALL') {
        dari = tahun + '-01-01';
        sampai = tahun + '-12-31';
        label = 'Rekap Tahunan (' + tahun + ')';
      } else {
        var ak30 = akhirBulan(tahun, Number(bulan));
        dari = tahun + '-' + bulan + '-01';
        sampai = tahun + '-' + bulan + '-' + p2(ak30);
        label = 'Per 30 Hari (' + NAMA_BULAN[Number(bulan) - 1] + ' ' + tahun + ')';
      }
    }

    return { mode: mode, tahun: tahun, bulan: bulan, blok: blok, dari: dari, sampai: sampai, label: label };
  }

  HAL.laporan = function (q) {
    var rk = hitungRentangRekap(q);
    var cari = q.q || '', pid = q.pemasok_id || '';
    var thSkrg = new Date().getFullYear();
    var daftarTahun = [];
    for (var y = thSkrg + 1; y >= thSkrg - 4; y--) daftarTahun.push(y);
    if (daftarTahun.indexOf(rk.tahun) < 0) daftarTahun.push(rk.tahun);

    return bacaBanyak([
      ['laporan.ringkas', { dari: rk.dari, sampai: rk.sampai, pemasok_id: pid }],
      ['timbang.list', { dari: rk.dari, sampai: rk.sampai, pemasok_id: pid, q: cari, limit: 2000 }],
      ['pemasok.list', {}]
    ]).then(function (h) {
      var lap = h[0], rows = h[1], pemList = h[2] || [];
      pemList.forEach(function (p) { S.pemasokMap[p.id] = p; });
      S.laporan = rows;
      var pemObj = pid ? (S.pemasokMap[pid] || null) : null;
      S.rekapMeta = {
        mode: rk.mode,
        tahun: rk.tahun,
        label: rk.label,
        dari: rk.dari,
        sampai: rk.sampai,
        pemasokNama: pemObj ? pemObj.nama : '',
        rows: rows
      };

      var aktifRows = rows.filter(function (t) { return t.status !== 'batal'; });
      var totNetto = sum(aktifRows, 'netto');
      var totKotor = sum(aktifRows, 'total_kotor');

      var maks = Math.max.apply(null, [1].concat(lap.harian.map(function (x) { return x.netto; })));
      var w = 48, totalW = Math.max(320, lap.harian.length * w + 16);
      var grafik = lap.harian.length
        ? '<div class="kartu"><div class="grafik-wrap"><svg class="grafik" viewBox="0 0 ' + totalW + ' 204" role="img" aria-label="Berat netto per hari">' +
          '<line class="grid-line" x1="8" y1="30" x2="' + (totalW - 8) + '" y2="30"/>' +
          '<line class="grid-line" x1="8" y1="100" x2="' + (totalW - 8) + '" y2="100"/>' +
          '<line class="grid-line" x1="8" y1="170" x2="' + (totalW - 8) + '" y2="170"/>' +
          lap.harian.map(function (x, i) {
            var t = Math.max(4, Math.round(x.netto / maks * 138)), xx = i * w + 12, y = 170 - t;
            var ringkasKg = x.netto >= 1000 ? (x.netto / 1000).toFixed(1) + 't' : Math.round(x.netto);
            return '<rect class="bar" x="' + xx + '" y="' + y + '" width="28" height="' + t + '" rx="6"><title>' + esc(x.tanggal) + ': ' + esc(kg(x.netto)) + '</title></rect>' +
              '<text class="nilai-bar" x="' + (xx + 14) + '" y="' + (y - 6) + '" text-anchor="middle">' + esc(ringkasKg) + '</text>' +
              '<text class="sumbu" x="' + (xx + 14) + '" y="190" text-anchor="middle">' + esc(x.tanggal.slice(8)) + '</text>';
          }).join('') + '</svg></div></div>'
        : kosongBox('Tidak ada data grafik pada periode ini.');

      var opsiTahun = daftarTahun.map(function (th) {
        return '<option value="' + th + '"' + (th === rk.tahun ? ' selected' : '') + '>' + th + '</option>';
      }).join('');
      var opsiBulan = (rk.mode === '30h' ? '<option value="ALL"' + (rk.bulan === 'ALL' ? ' selected' : '') + '>Semua Bulan (1 Tahun)</option>' : '') +
        NAMA_BULAN.map(function (nm, idx) {
          var v = p2(idx + 1);
          return '<option value="' + v + '"' + (rk.bulan === v ? ' selected' : '') + '>' + nm + '</option>';
        }).join('');
      var opsiBlok = rk.mode === '10h'
        ? '<label>Periode 10 Hari<select name="blok">' +
            '<option value="1"' + (rk.blok === '1' ? ' selected' : '') + '>Tgl 1 – 10</option>' +
            '<option value="2"' + (rk.blok === '2' ? ' selected' : '') + '>Tgl 11 – 20</option>' +
            '<option value="3"' + (rk.blok === '3' ? ' selected' : '') + '>Tgl 21 – Akhir Bulan</option>' +
          '</select></label>'
        : (rk.mode === '15h'
          ? '<label>Periode 15 Hari<select name="blok">' +
              '<option value="1"' + (rk.blok === '1' ? ' selected' : '') + '>Tgl 1 – 15</option>' +
              '<option value="2"' + (rk.blok === '2' ? ' selected' : '') + '>Tgl 16 – Akhir Bulan</option>' +
            '</select></label>'
          : '');
      var opsiPemFilter = '<option value="">Semua Pemasok</option>' + pemList.map(function (p) {
        return '<option value="' + esc(p.id) + '"' + (p.id === pid ? ' selected' : '') + '>' + esc(p.nama) + '</option>';
      }).join('');

      var bidangWaktu = rk.mode === 'tanggal'
        ? '<label>Tahun<select name="tahun">' + opsiTahun + '</select></label>' +
          '<label>Dari Tanggal<input type="date" name="dari" value="' + esc(rk.dari) + '"></label>' +
          '<label>Sampai Tanggal<input type="date" name="sampai" value="' + esc(rk.sampai) + '"></label>'
        : '<label>Tahun<select name="tahun">' + opsiTahun + '</select></label>' +
          '<label>Bulan<select name="bulan">' + opsiBulan + '</select></label>' + opsiBlok;

      var tombolMode = [
        ['tanggal', 'Per Tanggal'],
        ['10h', 'Per 10 Hr'],
        ['15h', 'Per 15 Hr'],
        ['30h', 'Per 30 Hr']
      ].map(function (x) {
        return '<button class="mode-pil' + (rk.mode === x[0] ? ' aktif' : '') + '" type="button" data-act="mode-rekap" data-mode="' + x[0] + '">' + x[1] + '</button>';
      }).join('');

      var tabel = rows.length
        ? '<div class="tabel-wrap"><table class="tabel"><thead><tr><th>No</th><th>Tanggal</th><th>Pemasok</th><th>Plat</th><th>Tukang Timbang</th><th class="num">Berat (Netto)</th><th class="num">Harga/kg</th><th class="num">Total Nominal</th><th class="num">Potongan</th><th class="num">Bersih</th><th>Status</th><th>Nota</th></tr></thead><tbody>' +
          rows.map(function (t, idx) {
            S.timbangMap[t.id] = t;
            var hrg = hitungHargaRow(t);
            var aksiNota = t.status !== 'batal'
              ? '<div class="aksi"><button class="btn sm wa" data-act="wa-nota" data-id="' + esc(t.id) + '" type="button">Nota WA</button>' +
                '<button class="btn sm" data-act="buka-nota" data-id="' + esc(t.id) + '" type="button">PDF</button></div>'
              : '-';
            return '<tr><td data-label="No">' + (idx + 1) + '</td><td data-label="Tanggal">' + esc(t.tanggal) + ' <small>' + esc(t.jam || '') + '</small></td><td data-label="Pemasok"><b>' + esc(t.pemasok) + '</b></td><td data-label="Plat">' + esc(t.plat || '-') + '</td>' +
              '<td data-label="Tukang Timbang">' + esc(t.pekerja || '-') + '</td>' +
              '<td class="num" data-label="Berat"><b>' + kg(t.netto) + '</b></td><td class="num" data-label="Harga/kg">' + rp(hrg) + '</td>' +
              '<td class="num" data-label="Total Nominal"><b>' + rp(t.total_kotor) + '</b></td>' +
              '<td class="num" data-label="Potongan">' + rp(t.potongan) + '</td><td class="num" data-label="Bersih"><b>' + rp(t.total_bersih) + '</b></td>' +
              '<td data-label="Status"><span class="badge st-' + esc(t.status) + '">' + esc(LBL_ST[t.status] || t.status) + '</span></td>' +
              '<td data-label="Nota">' + aksiNota + '</td></tr>';
          }).join('') + '</tbody></table></div>'
        : kosongBox('Tidak ada rincian timbangan pada periode ini.');

      return '<section class="hal"><div class="judul"><div class="judul-teks"><h1>Laporan &amp; Rekap Timbangan</h1><p class="muted">' + esc(rk.label) + '</p></div></div>' +
        '<form class="kartu rekap-panel" id="form-lap" data-form="filter-lap">' +
          '<input type="hidden" name="mode" value="' + esc(rk.mode) + '">' +
          '<div class="mode-rekap" role="group" aria-label="Opsi periode rekapan">' + tombolMode + '</div>' +
          '<div class="filter">' + bidangWaktu +
            '<label>Pemasok<select name="pemasok_id">' + opsiPemFilter + '</select></label>' +
            '<label class="cari">Cari plat / petugas / pemasok<input name="q" value="' + esc(cari) + '" placeholder="Opsional..."></label>' +
          '</div>' +
          '<div class="filter-aksi">' +
            '<button class="btn main" type="submit">Tampilkan Rekap</button>' +
            '<button class="btn emas" data-act="cetak-rekap" type="button">' + ico('printer') + 'Cetak Rekap (5 Kolom)</button>' +
            '<button class="btn" data-act="csv-rekap" type="button">' + ico('download') + 'CSV Rekap</button>' +
            '<button class="btn" data-act="csv" type="button">' + ico('download') + 'CSV Lengkap</button>' +
          '</div>' +
        '</form>' +
        kpi([
          ['Total berat timbangan', kg(cari ? totNetto : lap.total.netto), 'timbang', 'nada-utama'],
          ['Total nominal', rp(cari ? totKotor : lap.total.kotor), 'pinjaman', 'nada-emas'],
          ['Sisa pinjaman', rp(lap.sisa_pinjaman), 'laporan', 'nada-ok']
        ]) +
        bagianHead('Grafik netto per hari') + grafik +
        bagianHead('Rincian timbangan', rows.length) + tabel + '</section>';
    });
  };

  HAL.pemasok = function () {
    return baca('pemasok.list', {}).then(function (list) {
      (list || []).forEach(function (p) { S.pemasokMap[p.id] = p; });
      var form = '<form class="kartu form" data-form="pemasok" novalidate>' +
        '<div class="form-head">' + ico('pemasok') + '<h2>Tambah pemasok baru</h2></div>' +
        '<div class="grid2"><div class="field"><label for="m-nama">Nama pemasok / petani</label><input id="m-nama" name="nama" placeholder="Nama lengkap" required></div>' +
        '<div class="field"><label for="m-kon">Kontak (WhatsApp)</label><input id="m-kon" name="kontak" inputmode="tel" placeholder="08xxxxxxxxxx"></div></div>' +
        '<div class="field"><label for="m-keb">Kebun atau asal</label><input id="m-keb" name="kebun" placeholder="Contoh: Desa Mahato / Blok A"></div>' +
        '<button class="btn main" type="submit">' + ico('plus') + 'Simpan pemasok</button></form>';
      var daftar = list.length ? '<ul class="daftar">' + list.map(function (p) {
        return '<li class="kartu baris"><div><b>' + esc(p.nama) + '</b>' +
          '<div class="meta-sub"><span>' + esc(p.kontak || 'Tanpa nomor') + '</span><span>·</span><span>' + esc(p.kebun || 'Asal belum diisi') + '</span></div></div></li>';
      }).join('') + '</ul>' : kosongBox('Belum ada pemasok terdaftar.');
      return '<section class="hal"><div class="judul"><div class="judul-teks"><h1>Pemasok</h1><p class="muted">Kelola data petani dan kebun pemasok buah sawit.</p></div></div>' +
        form + bagianHead('Daftar pemasok', list.length) + daftar + '</section>';
    });
  };

  HAL.pengguna = function () {
    return baca('pengguna.list', {}).then(function (list) {
      var menunggu = list.filter(function (u) { return u.aktif === 'MENUNGGU'; });
      var lain = list.filter(function (u) { return u.aktif !== 'MENUNGGU'; });

      var blokMenunggu = menunggu.length
        ? bagianHead('Menunggu persetujuan', menunggu.length) + '<ul class="daftar">' + menunggu.map(function (u) {
            return '<li class="kartu baris"><div><b>' + esc(u.nama) + '</b>' +
              '<div class="meta-sub"><span>@' + esc(u.username) + '</span><span>·</span><span>Calon Tukang Timbang</span></div></div>' +
              '<div class="aksi"><span class="badge st-menunggu">Menunggu</span>' +
              '<button class="btn main sm" data-act="setujui" type="button" data-id="' + esc(u.id) + '" data-nama="' + esc(u.nama) + '" data-username="' + esc(u.username) + '" data-peran="' + esc(u.peran) + '">Setujui</button>' +
              '<button class="btn sm bahaya" data-act="tolak" type="button" data-id="' + esc(u.id) + '" data-nama="' + esc(u.nama) + '">Tolak</button></div></li>';
          }).join('') + '</ul>'
        : '';

      var form = '<form class="kartu form" id="form-pengguna" data-form="pengguna" novalidate>' +
        '<div class="form-head">' + ico('pengguna') + '<h2 id="u-judul">Tambah Tukang Timbang / Pengguna</h2></div>' +
        '<div class="edit-bar" id="u-edit-bar" hidden><span id="u-edit-lbl">Mode edit akun</span>' +
        '<button class="btn sm" data-act="batal-edit-user" type="button">Batal Edit</button></div>' +
        '<input type="hidden" id="u-id" name="id" value="">' +
        '<input type="hidden" id="u-aktif" name="aktif" value="YA">' +
        '<div class="grid2"><div class="field"><label for="u-nama">Nama lengkap</label><input id="u-nama" name="nama" placeholder="Nama petugas" required></div>' +
        '<div class="field"><label for="u-user">Username (tanpa spasi)</label><input id="u-user" name="username" autocomplete="off" placeholder="contoh: budi_timbang" required></div></div>' +
        '<div class="grid2"><div class="field"><label for="u-peran">Peran</label><select id="u-peran" name="peran"><option value="pekerja">Tukang Timbang</option><option value="toke">Toke (Admin)</option></select></div>' +
        '<div class="field"><label for="u-pin" id="u-pin-lbl">PIN (4 sampai 6 angka)</label><input id="u-pin" name="pin" type="password" inputmode="numeric" maxlength="6" placeholder="••••••" required></div></div>' +
        '<div class="form-aksi"><button class="btn main" id="u-submit" type="submit">' + ico('plus') + 'Simpan akun</button></div></form>';

      var daftar = lain.length ? '<ul class="daftar">' + lain.map(function (u) {
        var aktif = u.aktif !== 'TIDAK';
        var adalahSaya = S.me && S.me.id === u.id;
        return '<li class="kartu baris"><div><b>' + esc(u.nama) + (adalahSaya ? ' <small>(Anda)</small>' : '') + '</b>' +
          '<div class="meta-sub"><span>@' + esc(u.username) + '</span><span>·</span><span>' + (u.peran === 'toke' ? 'Toke (Admin)' : 'Tukang Timbang') + '</span></div></div>' +
          '<div class="aksi"><span class="badge ' + (aktif ? 'st-selesai' : 'st-batal') + '">' + (aktif ? 'Aktif' : 'Nonaktif') + '</span>' +
          '<button class="btn sm" data-act="edit-user" type="button" data-id="' + esc(u.id) + '" data-nama="' + esc(u.nama) + '" data-username="' + esc(u.username) + '" data-peran="' + esc(u.peran) + '" data-aktif="' + (aktif ? 'YA' : 'TIDAK') + '">Edit / PIN</button>' +
          (adalahSaya ? '' : '<button class="btn sm' + (aktif ? ' bahaya' : '') + '" data-act="aktif" type="button" data-id="' + esc(u.id) + '" data-nama="' + esc(u.nama) + '" data-username="' + esc(u.username) + '" data-peran="' + esc(u.peran) + '" data-aktif="' + (aktif ? 'YA' : 'TIDAK') + '">' + (aktif ? 'Nonaktifkan' : 'Aktifkan') + '</button>') +
          '</div></li>';
      }).join('') + '</ul>' : kosongBox('Belum ada pengguna aktif.');

      return '<section class="hal"><div class="judul"><div class="judul-teks"><h1>Akun Pengguna</h1><p class="muted">Kelola akun Toke &amp; Tukang Timbang, setujui pendaftar baru, atau reset PIN.</p></div></div>' +
        blokMenunggu + form + bagianHead('Daftar akun', lain.length) + daftar + '</section>';
    });
  };

  HAL.pengaturan = function () {
    return baca('pengaturan.get', {}).then(function (s) {
      if (s && s.nama_usaha) simpanUsaha(s.nama_usaha, s.alamat_usaha || '');
      return '<section class="hal"><div class="judul"><div class="judul-teks"><h1>Pengaturan</h1><p class="muted">Atur harga beli buah sawit dan identitas RAM untuk kop Nota WA &amp; PDF.</p></div></div>' +
        '<form class="kartu form" data-form="pengaturan" novalidate>' +
        '<div class="form-head">' + ico('pengaturan') + '<h2>Harga &amp; Identitas Lapak / RAM</h2></div>' +
        '<div class="field"><label for="s-harga">Harga per kg (Rp)</label><input id="s-harga" name="harga_kg" inputmode="numeric" value="' + esc(s.harga_kg) + '" required></div>' +
        '<div class="grid2"><div class="field"><label for="s-usaha">Nama RAM / Lapak (tampil di Nota)</label><input id="s-usaha" name="nama_usaha" value="' + esc(s.nama_usaha || S.usaha.nama || 'TIMBUSA') + '" placeholder="Contoh: RAM SAWIT MAKMUR"></div>' +
        '<div class="field"><label for="s-alamat">Alamat / Nomor Kontak RAM</label><input id="s-alamat" name="alamat_usaha" value="' + esc(s.alamat_usaha || S.usaha.alamat || '') + '" placeholder="Contoh: Desa Mahato · WA 0812..."></div></div>' +
        '<p class="muted" style="margin:0">Harga baru berlaku untuk timbangan yang disimpan sesudah perubahan.</p>' +
        '<button class="btn main" type="submit">Simpan pengaturan</button></form></section>';
    });
  };

  HAL.lainnya = function () {
    var item = MENU.filter(function (m) { return m.roles.indexOf('toke') >= 0 && !m.bawah; });
    var desc = {
      laporan: 'Rekap tonase harian, grafik & unduh CSV',
      pemasok: 'Data petani & kebun pemasok sawit',
      pengguna: 'Kelola akun Tukang Timbang, persetujuan & PIN',
      pengaturan: 'Ubah harga TBS per kilogram'
    };
    return Promise.resolve('<section class="hal"><div class="judul"><div class="judul-teks"><h1>Menu Lainnya</h1><p class="muted">Pengelolaan laporan, data master, dan pengaturan.</p></div></div><ul class="daftar">' +
      item.map(function (m) {
        return '<li><a class="kartu baris menu-item-link" href="#/' + m.id + '">' +
          '<div class="menu-item-kiri"><span class="menu-item-ico" aria-hidden="true">' + (ICONS[m.id] || '') + '</span>' +
          '<div><b>' + esc(m.nama) + '</b><small style="display:block">' + esc(desc[m.id] || '') + '</small></div></div>' +
          '<span class="chev" aria-hidden="true">›</span></a></li>';
      }).join('') + '</ul><button class="btn bahaya" data-act="keluar" type="button">Keluar dari aplikasi</button></section>');
  };

  // ---------- aksi tombol & kirim formulir
  function kirim(f, jalankan, gagal) {
    var tb = f.querySelector('[type=submit]');
    var asli = tb ? tb.innerHTML : '';
    if (tb) { tb.disabled = true; tb.textContent = 'Memproses...'; }
    return Promise.resolve().then(jalankan).catch(function (e) {
      if (gagal) gagal(e); else toast(e.message);
    }).then(function () { if (tb) { tb.disabled = false; tb.innerHTML = asli; } });
  }

  function tampilErr(el, msg) { el.textContent = msg; el.hidden = !msg; }

  function unduhCsv() {
    var rows = S.laporan || [];
    if (!rows.length) { toast('Tidak ada data untuk diunduh'); return; }
    var kepala = ['Tanggal', 'Jam', 'Pemasok', 'Plat', 'Tukang Timbang', 'Netto (kg)', 'Nilai kotor', 'Potongan', 'Bersih', 'Status'];
    var baris = rows.map(function (t) {
      return [t.tanggal, t.jam, t.pemasok, t.plat, t.pekerja || '-', t.netto, t.total_kotor, t.potongan, t.total_bersih, t.status].map(function (v) {
        return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
      }).join(';');
    });
    var csv = '\uFEFF' + kepala.join(';') + '\n' + baris.join('\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = 'laporan-timbusa-' + hariIni() + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
  }

  var ACT = {
    hadir: function (b) {
      var id = b.getAttribute('data-id');
      b.disabled = true;
      api('jadwal.hadir', { id: id }).then(function () {
        S.cache = {};
        location.hash = '#/timbang?jadwal=' + encodeURIComponent(id);
      }).catch(function (e) { b.disabled = false; toast(e.message); });
    },
    batal: function (b) {
      if (!window.confirm('Batalkan timbangan ini? Potongan pinjaman akan dikembalikan.')) return;
      api('timbang.batal', { id: b.getAttribute('data-id') }).then(function () {
        toast('Timbangan dibatalkan'); segar();
      }).catch(function (e) { toast(e.message); });
    },
    'tab-auth': function (b) {
      var tab = b.getAttribute('data-tab');
      var masuk = tab !== 'daftar';
      document.querySelectorAll('.auth-tab').forEach(function (el) {
        var aktif = el.getAttribute('data-tab') === tab;
        el.classList.toggle('aktif', aktif);
        el.setAttribute('aria-selected', aktif ? 'true' : 'false');
      });
      $('#pane-masuk').hidden = !masuk;
      $('#pane-daftar').hidden = masuk;
      tampilErr($('#l-err'), '');
      tampilErr($('#r-err'), '');
      var rok = $('#r-ok');
      if (rok) { rok.textContent = ''; rok.hidden = true; }
    },
    setujui: function (b) {
      b.disabled = true;
      api('pengguna.save', {
        id: b.getAttribute('data-id'), nama: b.getAttribute('data-nama'),
        username: b.getAttribute('data-username'), peran: b.getAttribute('data-peran') || 'pekerja',
        aktif: 'YA'
      }).then(function () { toast('Akun Tukang Timbang disetujui'); segar(); })
        .catch(function (e) { b.disabled = false; toast(e.message); });
    },
    tolak: function (b) {
      var nama = b.getAttribute('data-nama') || 'pendaftar ini';
      if (!window.confirm('Tolak dan hapus pendaftaran ' + nama + '?')) return;
      b.disabled = true;
      api('pengguna.tolak', { id: b.getAttribute('data-id') })
        .then(function () { toast('Pendaftaran ditolak'); segar(); })
        .catch(function (e) { b.disabled = false; toast(e.message); });
    },
    'edit-user': function (b) {
      var f = $('#form-pengguna');
      if (!f) return;
      $('#u-id').value = b.getAttribute('data-id') || '';
      $('#u-aktif').value = b.getAttribute('data-aktif') || 'YA';
      $('#u-nama').value = b.getAttribute('data-nama') || '';
      $('#u-user').value = b.getAttribute('data-username') || '';
      $('#u-peran').value = b.getAttribute('data-peran') || 'pekerja';
      $('#u-pin').value = '';
      $('#u-pin').required = false;
      $('#u-pin-lbl').textContent = 'PIN baru (kosongkan jika tidak ganti PIN)';
      $('#u-judul').textContent = 'Edit Akun / Reset PIN';
      $('#u-edit-lbl').textContent = 'Sedang mengedit @' + (b.getAttribute('data-username') || '');
      $('#u-edit-bar').hidden = false;
      $('#u-submit').textContent = 'Simpan perubahan';
      f.scrollIntoView({ behavior: 'smooth', block: 'start' });
      $('#u-nama').focus();
    },
    'batal-edit-user': function () {
      var f = $('#form-pengguna');
      if (!f) return;
      f.reset();
      $('#u-id').value = '';
      $('#u-aktif').value = 'YA';
      $('#u-pin').required = true;
      $('#u-pin-lbl').textContent = 'PIN (4 sampai 6 angka)';
      $('#u-judul').textContent = 'Tambah Tukang Timbang / Pengguna';
      $('#u-edit-bar').hidden = true;
      $('#u-submit').innerHTML = ico('plus') + 'Simpan akun';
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
    'buka-nota': function (b) {
      bukaNota(b.getAttribute('data-id'));
    },
    'tutup-nota': function () {
      tutupNota();
    },
    'cetak-nota': function () {
      window.print();
    },
    'print-bt': function (b) {
      if (!S.notaAktif || !window.TimbusaPrinter) return;
      var rg = $('#nota-rangkap') ? Number($('#nota-rangkap').value) || 1 : 1;
      try { localStorage.setItem('tb_rangkap', String(rg)); } catch (e) { }
      var asli = b.innerHTML;
      b.disabled = true;
      b.textContent = 'Mencetak 58mm...';
      window.TimbusaPrinter.cetakBluetooth(S.notaAktif, {
        namaUsaha: (S.usaha && S.usaha.nama) || 'TIMBUSA',
        alamatUsaha: (S.usaha && S.usaha.alamat) || '',
        toke: S.me && S.me.peran === 'toke',
        rangkap: rg
      }).then(function () {
        toast('Struk 58mm terkirim ke printer Bluetooth');
      }).catch(function (e) {
        if (e && e.name === 'NotFoundError') return; // batal pilih printer
        toast(e && e.message ? e.message : 'Gagal terhubung ke printer Bluetooth');
      }).then(function () {
        b.disabled = false;
        b.innerHTML = asli;
      });
    },
    'print-rawbt': function () {
      if (!S.notaAktif || !window.TimbusaPrinter) return;
      var rg = $('#nota-rangkap') ? Number($('#nota-rangkap').value) || 1 : 1;
      try { localStorage.setItem('tb_rangkap', String(rg)); } catch (e) { }
      window.TimbusaPrinter.cetakRawBT(S.notaAktif, {
        namaUsaha: (S.usaha && S.usaha.nama) || 'TIMBUSA',
        alamatUsaha: (S.usaha && S.usaha.alamat) || '',
        toke: S.me && S.me.peran === 'toke',
        rangkap: rg
      });
      toast('Mengirim struk 58mm ke aplikasi RawBT...');
    },
    'salin-nota': function () {
      if (!S.notaAktif) return;
      var teks = teksNotaWa(S.notaAktif);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(teks).then(function () { toast('Teks nota disalin'); }, function () { toast('Gagal menyalin otomatis'); });
      } else {
        var ta = document.createElement('textarea');
        ta.value = teks; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); toast('Teks nota disalin'); } catch (e) { toast('Gagal menyalin'); }
        ta.remove();
      }
    },
    'wa-nota': function (b) {
      var t = S.timbangMap[b.getAttribute('data-id')];
      if (!t) { toast('Data timbangan tidak ditemukan.'); return; }
      if (!formatWaNomor(cariKontak(t))) {
        toast('Nomor WA pemasok belum diisi — pilih kontak di WhatsApp');
      }
      window.open(urlWaNota(t), '_blank', 'noopener');
    },
    'install-pwa': function () {
      if (!S.installPrompt) {
        toast('Buka menu browser (⋮) lalu pilih "Tambahkan ke Layar Utama".');
        return;
      }
      var p = S.installPrompt;
      S.installPrompt = null;
      p.prompt();
      p.userChoice.then(function (res) {
        if (res && res.outcome === 'accepted') {
          var b1 = $('#btn-install-top'), b2 = $('#btn-install-login');
          if (b1) b1.hidden = true;
          if (b2) b2.hidden = true;
          toast('TIMBUSA dipasang di perangkat Anda');
        }
      }).catch(function () { });
    },
    segar: function () { toast('Menyegarkan data...'); segar(); },
    'mode-rekap': function (b) {
      var mode = b.getAttribute('data-mode') || '30h';
      var f = $('#form-lap'), o = f ? formObj(f) : {};
      var params = ['mode=' + encodeURIComponent(mode)];
      if (o.tahun) params.push('tahun=' + encodeURIComponent(o.tahun));
      if (mode !== 'tanggal' && o.bulan) params.push('bulan=' + encodeURIComponent(o.bulan === 'ALL' && mode !== '30h' ? p2(new Date().getMonth() + 1) : o.bulan));
      if (mode === 'tanggal') {
        var tglDefault = hariIni();
        params.push('dari=' + encodeURIComponent(o.dari || tglDefault));
        params.push('sampai=' + encodeURIComponent(o.sampai || o.dari || tglDefault));
      }
      if (o.pemasok_id) params.push('pemasok_id=' + encodeURIComponent(o.pemasok_id));
      if (o.q) params.push('q=' + encodeURIComponent(o.q));
      location.hash = '#/laporan?' + params.join('&');
    },
    'cetak-rekap': function () { bukaCetakRekap(); },
    'csv-rekap': function () {
      var meta = S.rekapMeta;
      var item = meta ? bangunBarisRekap(meta.rows) : [];
      if (!item.length) { toast('Tidak ada data rekap untuk diunduh'); return; }
      var kepala = ['No. Urut', 'Tanggal', 'Berat Timbangan (kg)', 'Harga per kg (Rp)', 'Total Nominal (Rp)'];
      var baris = item.map(function (r) {
        return [r.no, r.tanggal, r.berat, r.harga, r.nominal].map(function (v) {
          return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
        }).join(';');
      });
      baris.push('"TOTAL";"";"' + sum(item, 'berat') + '";"";"' + sum(item, 'nominal') + '"');
      var csv = '\uFEFF' + kepala.join(';') + '\n' + baris.join('\n');
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      a.download = 'rekap-timbusa-' + (meta.dari || hariIni()) + '.csv';
      document.body.appendChild(a); a.click(); a.remove();
    },
    csv: function () { unduhCsv(); },
    tema: function () {
      var gelap = document.documentElement.getAttribute('data-theme') === 'dark';
      document.documentElement.setAttribute('data-theme', gelap ? 'light' : 'dark');
      try { localStorage.setItem('tb_tema', gelap ? 'light' : 'dark'); } catch (e) { }
      setTemaIkon();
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
    daftar: function (f) {
      var el = $('#r-err'), ok = $('#r-ok');
      tampilErr(el, '');
      ok.textContent = ''; ok.hidden = true;
      var o = formObj(f);
      var nama = String(o.nama || '').trim();
      var uname = String(o.username || '').trim().toLowerCase();
      var pin = String(o.pin || '');
      if (!nama) return tampilErr(el, 'Nama lengkap wajib diisi.');
      if (!/^[a-z0-9._-]{3,24}$/.test(uname)) return tampilErr(el, 'Username harus 3–24 karakter tanpa spasi (huruf kecil, angka, titik, _ atau -).');
      if (!/^\d{4,6}$/.test(pin)) return tampilErr(el, 'PIN harus 4 sampai 6 angka.');
      if (pin !== String(o.pin2 || '')) return tampilErr(el, 'Ulangi PIN tidak cocok.');
      kirim(f, function () {
        return api('auth.register', { nama: nama, username: uname, pin: pin }).then(function () {
          f.reset();
          ok.textContent = 'Pendaftaran berhasil dikirim untuk @' + uname + '! Hubungi Toke untuk menyetujui akun Anda, lalu masuk di tab Masuk.';
          ok.hidden = false;
          toast('Pendaftaran dikirim ke Toke');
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
      // Kirim tanggal & jam persis sesuai jam penginputan di perangkat petugas
      var tglInput = hariIni();
      var jamInput = /^\d{2}:\d{2}$/.test(String(o.jam || '')) ? String(o.jam) : jamIni();
      o.tanggal = tglInput;
      o.jam = jamInput;
      kirim(f, function () {
        return api('timbang.save', o).then(function (d) {
          toast('Tersimpan. Netto ' + kg(d.netto));
          var pInfo = S.pemasokMap[o.pemasok_id] || {};
          var baruObj = {
            id: d.id,
            tanggal: d.tanggal || tglInput,
            jam: d.jam || jamInput,
            pemasok_id: o.pemasok_id,
            pemasok: pInfo.nama || (f.querySelector('#t-pem option:checked') ? f.querySelector('#t-pem option:checked').textContent : '-'),
            kontak: pInfo.kontak || '',
            kebun: pInfo.kebun || '',
            plat: String(o.plat || '').toUpperCase().trim(),
            bruto: bruto,
            tara: tara,
            netto: d.netto,
            pekerja: S.me ? S.me.nama : '-',
            catatan: o.catatan || '',
            status: 'aktif'
          };
          if (d.total_kotor !== undefined) {
            baruObj.total_kotor = d.total_kotor;
            baruObj.potongan = d.potongan || 0;
            baruObj.total_bersih = d.total_bersih;
            baruObj.harga_kg = d.harga_kg || (d.netto > 0 ? Math.round(d.total_kotor / d.netto) : 0);
          }
          S.timbangMap[d.id] = baruObj;
          location.hash = '#/timbang';
          segar();
          bukaNota(d.id);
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
      var o = formObj(f);
      var sedangEdit = !!o.id;
      kirim(f, function () {
        return api('pengguna.save', o).then(function () {
          toast(sedangEdit ? 'Perubahan akun disimpan' : 'Akun pengguna disimpan');
          segar();
        });
      });
    },
    pengaturan: function (f) {
      var o = formObj(f);
      kirim(f, function () {
        return api('pengaturan.save', o).then(function () {
          simpanUsaha(o.nama_usaha, o.alamat_usaha);
          toast('Pengaturan disimpan');
          segar();
        });
      });
    },
    'filter-tgl': function (f) {
      location.hash = '#/jadwal?tgl=' + encodeURIComponent(formObj(f).tgl || hariIni());
    },
    'filter-lap': function (f) {
      var o = formObj(f);
      var mode = o.mode || '30h';
      var params = ['mode=' + encodeURIComponent(mode)];
      if (o.tahun) params.push('tahun=' + encodeURIComponent(o.tahun));
      if (mode === 'tanggal') {
        var dari = o.dari || hariIni(), sampai = o.sampai || dari;
        if (o.tahun && /^\d{4}$/.test(o.tahun) && dari.slice(0, 4) !== o.tahun) {
          dari = o.tahun + '-01-01';
          sampai = o.tahun + '-12-31';
        }
        params.push('dari=' + encodeURIComponent(dari));
        params.push('sampai=' + encodeURIComponent(sampai));
      } else {
        if (o.bulan) params.push('bulan=' + encodeURIComponent(o.bulan));
        if (o.blok) params.push('blok=' + encodeURIComponent(o.blok));
      }
      if (o.pemasok_id) params.push('pemasok_id=' + encodeURIComponent(o.pemasok_id));
      if (o.q) params.push('q=' + encodeURIComponent(o.q));
      location.hash = '#/laporan?' + params.join('&');
    }
  };

  document.addEventListener('click', function (e) {
    if (e.target && e.target.id === 'modal-nota') { tutupNota(); return; }
    var b = e.target.closest('[data-act]');
    if (b && ACT[b.getAttribute('data-act')]) ACT[b.getAttribute('data-act')](b);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !$('#modal-nota').hidden) tutupNota();
  });
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('form[data-form]');
    if (!f) return;
    e.preventDefault();
    var nama = f.getAttribute('data-form');
    if (FORM[nama]) FORM[nama](f);
  });
  // Pratinjau netto langsung saat bruto/tara diisi + tandai bila jam diubah manual.
  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 't-jam') {
      e.target.setAttribute('data-manual', '1');
      return;
    }
    var f = e.target.form;
    if (!f || f.getAttribute('data-form') !== 'timbang') return;
    var o = formObj(f), n = Number(o.bruto) - Number(o.tara);
    $('#netto').textContent = (o.bruto && o.tara && n > 0) ? kg(n) : '0 kg';
  });
  // Auto-terapkan saat dropdown Tahun/Bulan/Periode/Pemasok diubah di halaman Laporan
  document.addEventListener('change', function (e) {
    var f = e.target && e.target.form;
    if (f && f.id === 'form-lap' && e.target.tagName === 'SELECT') {
      FORM['filter-lap'](f);
    }
  });
  // Perbarui otomatis jam penimbangan tiap 15 detik selama belum diubah manual.
  setInterval(function () {
    var el = $('#t-jam');
    if (el && !el.getAttribute('data-manual') && document.activeElement !== el) {
      el.value = jamIni();
    }
  }, 15000);
  window.addEventListener('hashchange', function () { go(false); });
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    S.installPrompt = e;
    var b1 = $('#btn-install-top'), b2 = $('#btn-install-login');
    if (b1) b1.hidden = false;
    if (b2) b2.hidden = false;
  });
  window.addEventListener('appinstalled', function () {
    S.installPrompt = null;
    var b1 = $('#btn-install-top'), b2 = $('#btn-install-login');
    if (b1) b1.hidden = true;
    if (b2) b2.hidden = true;
  });
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () { });
    });
  }

  // ---------- start
  (function init() {
    var t = null;
    try { t = localStorage.getItem('tb_tema'); } catch (e) { }
    if (t) document.documentElement.setAttribute('data-theme', t);
    setTemaIkon();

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
