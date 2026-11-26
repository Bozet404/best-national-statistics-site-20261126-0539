/* NusaStat — halaman dan interaksi. Perute hash (#/penduduk, dst),
   tabel provinsi yang bisa dicari dan diurutkan, serta unduh CSV. */
"use strict";

var NUSA_VIEWS = (function () {
  var D = NUSA_DATA;
  var C = NUSA_CHARTS;

  var PAGES = [
    { id: "", label: "Beranda" },
    { id: "penduduk", label: "Penduduk" },
    { id: "ekonomi", label: "Ekonomi" },
    { id: "provinsi", label: "Provinsi" },
    { id: "tenaga-kerja", label: "Tenaga Kerja" },
    { id: "harga", label: "Harga" },
    { id: "tentang", label: "Tentang" }
  ];

  function el(html) {
    var t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstChild;
  }

  function fmtID(n, d) { return C.fmt(n, d == null ? 0 : d); }

  function kpiCard(k) {
    return '<article class="kpi"><p class="kpi-label">' + C.esc(k.label) + '</p>' +
      '<p class="kpi-value">' + C.esc(k.value) + '</p>' +
      '<p class="kpi-sub">' + C.esc(k.sub) + '</p>' +
      '<p class="kpi-src">Sumber: ' + C.esc(k.source) + '</p></article>';
  }

  function sectionHead(title, sub) {
    return '<div class="sec-head"><h2>' + C.esc(title) + '</h2><p>' + C.esc(sub) + '</p></div>';
  }

  function srcLine(text) {
    return '<p class="src-line">' + C.esc(text) + '</p>';
  }

  /* ---------- Beranda ---------- */
  function renderHome(root) {
    var cards = D.kpi.map(kpiCard).join("");
    var growth = D.gdpGrowth.map(function (g) { return { label: String(g.year), value: g.value }; });
    var top5 = D.provinces.slice().sort(function (a, b) { return b.pop - a.pop; }).slice(0, 5)
      .map(function (p) { return { label: p.name, value: p.pop }; });
    root.innerHTML =
      '<section class="hero">' +
        '<p class="hero-eyebrow">Portal statistik resmi-style &middot; Data 2024</p>' +
        '<h1>Angka Indonesia,<br>dalam satu tempat.</h1>' +
        '<p class="hero-sub">Jelajahi penduduk, ekonomi, tenaga kerja, dan harga di 38 provinsi — ' +
        'dengan angka nyata, sumber, dan tahun yang jelas. Semua halaman bisa dibuka ' +
        'tanpa internet.</p>' +
        '<p class="hero-actions"><a class="btn btn-primary" href="#/provinsi">Jelajahi 38 provinsi</a>' +
        ' <a class="btn" href="#/ekonomi">Lihat ekonomi 2024</a></p>' +
      '</section>' +
      '<section>' + sectionHead("Sekilas Indonesia 2024", "Delapan angka yang paling sering dicari.") +
        '<div class="kpi-grid">' + cards + '</div>' + srcLine(D.sourcesNote) + '</section>' +
      '<section><div class="two-col">' +
        '<div class="card"><h3>Pertumbuhan ekonomi, 2019–2024</h3>' +
          C.lineChart(growth, { unit: "%", digits: 2 }) +
          srcLine("Sumber: BPS, Berita Resmi Statistik, Februari 2025.") +
          '<p><a class="btn btn-small" href="#/ekonomi">Buka halaman Ekonomi &rarr;</a></p></div>' +
        '<div class="card"><h3>Provinsi terpadat, 2024</h3>' +
          C.hbarChart(top5, { unit: "jt jiwa", digits: 2 }) +
          srcLine("Sumber: BPS, estimasi penduduk pertengahan 2024.") +
          '<p><a class="btn btn-small" href="#/provinsi">Buka halaman Provinsi &rarr;</a></p></div>' +
      '</div></section>' +
      '<section class="card highlight-card"><h3>Sorotan</h3><ul class="bullets">' +
        '<li><strong>281,6 juta jiwa</strong> — penduduk Indonesia pertengahan 2024; Jawa Barat provinsi terpadat dengan 49,9 juta jiwa.</li>' +
        '<li><strong>5,03%</strong> — ekonomi tumbuh 2024, ditopang industri pengolahan (18,7% PDB) dan perdagangan (13,0%).</li>' +
        '<li><strong>1,57%</strong> — inflasi Desember 2024, terendah dalam enam tahun terakhir.</li>' +
        '<li><strong>9,03%</strong> — tingkat kemiskinan Maret 2024, turun dari 9,36% setahun sebelumnya.</li>' +
      '</ul></section>';
  }

  /* ---------- Penduduk ---------- */
  var popYear = 2024;
  var ageMode = "count";

  function renderPopulation(root) {
    var bars = D.populationByYear.map(function (p) { return { label: String(p.year), value: p.pop }; });
    var sel = D.populationByYear.filter(function (p) { return p.year === popYear; })[0];
    var total = D.ageGroups.reduce(function (s, g) { return s + g.pop; }, 0);
    var ageItems = D.ageGroups.map(function (g) {
      return { label: g.group, value: ageMode === "count" ? g.pop : Math.round(g.pop / total * 1000) / 10 };
    });
    root.innerHTML =
      '<section>' + sectionHead("Penduduk", "Berapa banyak kita, di mana tinggal, dan bagaimana komposisinya.") +
      '<div class="kpi-grid">' +
        kpiCard({ label: "Penduduk 2024", value: "281,6 jt", sub: "jiwa, pertengahan 2024", source: "BPS, 2024" }) +
        kpiCard({ label: "Laju tumbuh 2020–2024", value: "1,05%", sub: "per tahun (rata-rata)", source: "BPS, 2024" }) +
        kpiCard({ label: "Kepadatan", value: "148", sub: "jiwa per km² daratan", source: "BPS, 2024" }) +
        kpiCard({ label: "Rasio ketergantungan", value: "±46", sub: "per 100 penduduk usia kerja", source: "BPS, 2024" }) +
      '</div></section>' +
      '<section><div class="two-col">' +
        '<div class="card"><h3>Jumlah penduduk menurut tahun</h3>' +
          '<p class="btn-row" role="group" aria-label="Pilih tahun">' +
          D.populationByYear.map(function (p) {
            return '<button type="button" class="chip' + (p.year === popYear ? ' active' : '') + '" data-pop-year="' + p.year + '">' + p.year + '</button>';
          }).join("") + '</p>' +
          '<p class="big-number"><strong>' + fmtID(sel.pop, 1) + ' juta</strong> jiwa pada ' + sel.year + ' — ' + C.esc(sel.note) + '.</p>' +
          C.barChart(bars, { unit: "jt jiwa", digits: 1, highlight: String(popYear), color: "#0e7c7b" }) +
          srcLine("Sumber: BPS — Sensus Penduduk 2010 &amp; 2020, SUPAS 2015, estimasi 2024.") + '</div>' +
        '<div class="card"><h3>Struktur umur 2024</h3>' +
          '<p class="btn-row" role="group" aria-label="Tampilan struktur umur">' +
          '<button type="button" class="chip' + (ageMode === "count" ? ' active' : '') + '" data-age-mode="count">Jumlah (juta)</button>' +
          '<button type="button" class="chip' + (ageMode === "share" ? ' active' : '') + '" data-age-mode="share">Persen (%)</button></p>' +
          C.hbarChart(ageItems, { unit: ageMode === "count" ? "jt jiwa" : "%", digits: 1 }) +
          '<p>Indonesia masih dalam bonus demografi: <strong>68,3%</strong> penduduk berada pada usia kerja (15–64 tahun).</p>' +
          srcLine("Sumber: BPS, 2024 (perkiraan, dibulatkan).") + '</div>' +
      '</div></section>' +
      '<section class="card"><h3>Yang perlu diketahui</h3><ul class="bullets">' +
        '<li>Pulau Jawa dihuni sekitar <strong>56%</strong> penduduk Indonesia, padahal luasnya hanya sekitar 7% daratan.</li>' +
        '<li>DKI Jakarta adalah provinsi terpadat: sekitar <strong>16.100 jiwa/km²</strong>, sementara Kalimantan Utara terjarang: sekitar 10 jiwa/km².</li>' +
        '<li>Harapan hidup saat lahir 2024 mencapai <strong>74,2 tahun</strong> (BPS).</li>' +
      '</ul></section>';
    root.querySelectorAll("[data-pop-year]").forEach(function (b) {
      b.addEventListener("click", function () { popYear = parseInt(b.getAttribute("data-pop-year"), 10); renderPopulation(root); });
    });
    root.querySelectorAll("[data-age-mode]").forEach(function (b) {
      b.addEventListener("click", function () { ageMode = b.getAttribute("data-age-mode"); renderPopulation(root); });
    });
  }

  /* ---------- Ekonomi ---------- */
  var gdpChartType = "line";

  function downloadCsv(filename, rows) {
    var csv = rows.map(function (r) {
      return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(",");
    }).join("\r\n");
    var blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function renderEconomy(root) {
    var growth = D.gdpGrowth.map(function (g) { return { label: String(g.year), value: g.value }; });
    var nominal = D.gdpNominal.map(function (g) { return { label: String(g.year), value: g.value }; });
    var sectors = D.gdpSectors.map(function (s) { return { label: s.sector, value: s.share }; });
    var chart = gdpChartType === "line"
      ? C.lineChart(growth, { unit: "%", digits: 2 })
      : C.barChart(growth, { unit: "%", digits: 2, highlight: "2020" });
    var tradeRows = D.trade.map(function (t) {
      return '<article class="kpi"><p class="kpi-label">' + C.esc(t.label) + '</p><p class="kpi-value">US$' + fmtID(t.value, 1) + ' M</p><p class="kpi-sub">' + C.esc(t.note) + '</p><p class="kpi-src">Sumber: BPS, 2024</p></article>';
    }).join("");
    root.innerHTML =
      '<section>' + sectionHead("Ekonomi", "Seberapa besar ekonomi Indonesia dan dari mana ia tumbuh.") +
      '<div class="kpi-grid">' +
        kpiCard({ label: "PDB 2024", value: "Rp22.139 T", sub: "harga berlaku", source: "BPS, 2024" }) +
        kpiCard({ label: "Pertumbuhan 2024", value: "5,03%", sub: "y-on-y", source: "BPS, 2024" }) +
        kpiCard({ label: "PDB per kapita", value: "Rp78,6 jt", sub: "≈ US$4.960", source: "BPS, 2024" }) +
        kpiCard({ label: "Ekspor 2024", value: "US$264,7 M", sub: "surplus dagang US$31,0 M", source: "BPS, 2024" }) +
      '</div></section>' +
      '<section><div class="two-col">' +
        '<div class="card"><h3>Pertumbuhan PDB, 2019–2024</h3>' +
          '<p class="btn-row" role="group" aria-label="Jenis grafik">' +
          '<button type="button" class="chip' + (gdpChartType === "line" ? ' active' : '') + '" data-gdp-chart="line">Garis</button>' +
          '<button type="button" class="chip' + (gdpChartType === "bar" ? ' active' : '') + '" data-gdp-chart="bar">Batang</button></p>' +
          chart +
          '<p>Ekonomi sempat minus <strong>2,07%</strong> pada 2020 (pandemi), lalu pulih di atas 5% pada 2022–2024.</p>' +
          srcLine("Sumber: BPS, Berita Resmi Statistik PDB.") +
          '<p><button type="button" class="btn btn-small" id="dl-gdp">Unduh data PDB (CSV)</button></p></div>' +
        '<div class="card"><h3>PDB menurut lapangan usaha, 2024</h3>' +
          C.donutChart(sectors, {}) +
          '<p>Industri pengolahan adalah penyumbang terbesar PDB, diikuti perdagangan dan pertanian.</p>' +
          srcLine("Sumber: BPS, 2024 (pangsa %, dibulatkan).") + '</div>' +
      '</div></section>' +
      '<section>' + sectionHead("Perdagangan luar negeri 2024", "Ekspor, impor, dan neraca perdagangan.") +
      '<div class="kpi-grid">' + tradeRows + '</div>' +
      '<div class="card"><h3>PDB harga berlaku, 2019–2024 (Rp triliun)</h3>' +
      C.barChart(nominal, { unit: "Rp T", digits: 0 }) +
      srcLine("Sumber: BPS, 2024.") + '</div></section>';
    root.querySelectorAll("[data-gdp-chart]").forEach(function (b) {
      b.addEventListener("click", function () { gdpChartType = b.getAttribute("data-gdp-chart"); renderEconomy(root); });
    });
    root.querySelector("#dl-gdp").addEventListener("click", function () {
      var rows = [["Tahun", "Pertumbuhan PDB (%)", "PDB harga berlaku (Rp triliun)"]];
      D.gdpGrowth.forEach(function (g, i) { rows.push([g.year, g.value, D.gdpNominal[i].value]); });
      downloadCsv("nusastat-pdb-2019-2024.csv", rows);
    });
  }

  /* ---------- Provinsi ---------- */
  var provQuery = "";
  var provSortKey = "pop";
  var provSortDir = -1;
  var provMetric = "pop";
  var provSelected = null;

  function density(p) { return p.pop * 1000000 / p.area; }
  function share(p) {
    var total = D.provinces.reduce(function (s, x) { return s + x.pop; }, 0);
    return p.pop / total * 100;
  }

  function sortedProvinces() {
    var list = D.provinces.filter(function (p) {
      if (!provQuery) return true;
      var q = provQuery.toLowerCase();
      return p.name.toLowerCase().indexOf(q) !== -1 || p.capital.toLowerCase().indexOf(q) !== -1;
    });
    var key = provSortKey, dir = provSortDir;
    list.sort(function (a, b) {
      var va = key === "name" ? a.name : key === "capital" ? a.capital : key === "density" ? density(a) : key === "share" ? share(a) : a[key];
      var vb = key === "name" ? b.name : key === "capital" ? b.capital : key === "density" ? density(b) : key === "share" ? share(b) : b[key];
      if (va < vb) return -1 * dir;
      if (va > vb) return 1 * dir;
      return 0;
    });
    return list;
  }

  function renderProvinces(root) {
    var list = sortedProvinces();
    var top = D.provinces.slice().sort(function (a, b) {
      return provMetric === "pop" ? b.pop - a.pop : density(b) - density(a);
    }).slice(0, 10).map(function (p) {
      return { label: p.name, value: provMetric === "pop" ? p.pop : Math.round(density(p)) };
    });
    var arrow = provSortDir === 1 ? " ▲" : " ▼";
    function th(key, label) {
      return '<th><button type="button" class="th-btn" data-sort="' + key + '">' + label + (provSortKey === key ? arrow : "") + '</button></th>';
    }
    var rows = list.map(function (p) {
      return '<tr data-prov="' + C.esc(p.name) + '" tabindex="0"><td>' + C.esc(p.name) + '</td><td>' + C.esc(p.capital) + '</td>' +
        '<td class="num">' + fmtID(p.pop, 2) + '</td><td class="num">' + fmtID(p.area) + '</td>' +
        '<td class="num">' + fmtID(density(p)) + '</td><td class="num">' + fmtID(share(p), 2) + '%</td></tr>';
    }).join("");
    var sel = provSelected ? D.provinces.filter(function (p) { return p.name === provSelected; })[0] : null;
    var detail = "";
    if (sel) {
      detail = '<aside class="detail" id="prov-detail"><button type="button" class="detail-close" id="detail-close" aria-label="Tutup detail">&times;</button>' +
        '<h3>' + C.esc(sel.name) + '</h3>' +
        '<dl class="facts">' +
        '<div><dt>Ibu kota</dt><dd>' + C.esc(sel.capital) + '</dd></div>' +
        '<div><dt>Penduduk 2024</dt><dd>' + fmtID(sel.pop, 2) + ' juta jiwa</dd></div>' +
        '<div><dt>Luas daratan</dt><dd>' + fmtID(sel.area) + ' km²</dd></div>' +
        '<div><dt>Kepadatan</dt><dd>' + fmtID(density(sel)) + ' jiwa/km²</dd></div>' +
        '<div><dt>Pangsa penduduk nasional</dt><dd>' + fmtID(share(sel), 2) + '%</dd></div>' +
        '</dl>' +
        '<p class="src-line">Sumber: BPS, 2024 (angka dibulatkan). Klik baris lain untuk membandingkan.</p></aside>';
    }
    root.innerHTML =
      '<section>' + sectionHead("Provinsi", "38 provinsi: penduduk, luas, kepadatan, dan ibu kota. Klik baris untuk detail.") +
      '<div class="card"><h3>10 provinsi teratas</h3>' +
        '<p class="btn-row" role="group" aria-label="Metrik grafik provinsi">' +
        '<button type="button" class="chip' + (provMetric === "pop" ? ' active' : '') + '" data-prov-metric="pop">Penduduk (juta)</button>' +
        '<button type="button" class="chip' + (provMetric === "density" ? ' active' : '') + '" data-prov-metric="density">Kepadatan (jiwa/km²)</button></p>' +
        C.hbarChart(top, { unit: provMetric === "pop" ? "jt jiwa" : "jiwa/km²", digits: provMetric === "pop" ? 2 : 0 }) +
        srcLine("Sumber: BPS, estimasi penduduk pertengahan 2024.") + '</div></section>' +
      '<section><div class="card"><h3>Semua provinsi</h3>' +
        '<p><label class="search-label" for="prov-search">Cari provinsi atau ibu kota:</label> ' +
        '<input type="search" id="prov-search" placeholder="mis. Jawa, Medan, Kupang…" value="' + C.esc(provQuery) + '"></p>' +
        '<p class="result-count" id="prov-count">' + list.length + ' dari 38 provinsi ditampilkan. Klik tajuk kolom untuk mengurutkan.</p>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr>' +
        th("name", "Provinsi") + th("capital", "Ibu kota") + th("pop", "Penduduk (jt)") + th("area", "Luas (km²)") + th("density", "Kepadatan") + th("share", "Pangsa") +
        '</tr></thead><tbody>' + (rows || '<tr><td colspan="6">Tidak ada provinsi yang cocok dengan pencarian.</td></tr>') + '</tbody></table></div>' +
        srcLine("Sumber: BPS, 2024. Penduduk: estimasi pertengahan tahun, dibulatkan. Luas: daratan.") +
        '<p><button type="button" class="btn btn-small" id="dl-prov">Unduh tabel provinsi (CSV)</button></p>' +
        detail + '</div></section>';
    var search = root.querySelector("#prov-search");
    search.addEventListener("input", function () { provQuery = search.value; renderProvinces(root); var s2 = root.querySelector("#prov-search"); s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); });
    root.querySelectorAll("[data-sort]").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-sort");
        if (provSortKey === k) { provSortDir = -provSortDir; } else { provSortKey = k; provSortDir = k === "name" || k === "capital" ? 1 : -1; }
        renderProvinces(root);
      });
    });
    root.querySelectorAll("[data-prov-metric]").forEach(function (b) {
      b.addEventListener("click", function () { provMetric = b.getAttribute("data-prov-metric"); renderProvinces(root); });
    });
    root.querySelectorAll("tr[data-prov]").forEach(function (tr) {
      tr.addEventListener("click", function () { provSelected = tr.getAttribute("data-prov"); renderProvinces(root); var d = root.querySelector("#prov-detail"); if (d) d.scrollIntoView({ block: "nearest" }); });
      tr.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tr.click(); } });
    });
    var closeBtn = root.querySelector("#detail-close");
    if (closeBtn) closeBtn.addEventListener("click", function () { provSelected = null; renderProvinces(root); });
    root.querySelector("#dl-prov").addEventListener("click", function () {
      var rows = [["Provinsi", "Ibu kota", "Penduduk 2024 (juta)", "Luas (km2)", "Kepadatan (jiwa/km2)", "Pangsa (%)"]];
      D.provinces.forEach(function (p) { rows.push([p.name, p.capital, p.pop, p.area, Math.round(density(p)), Math.round(share(p) * 100) / 100]); });
      downloadCsv("nusastat-provinsi-2024.csv", rows);
    });
  }

  /* ---------- Tenaga Kerja ---------- */
  var labourSeries = "unemp";

  function renderLabour(root) {
    var items = labourSeries === "unemp"
      ? D.unemployment.map(function (u) { return { label: String(u.year), value: u.value }; })
      : D.poverty.map(function (u) { return { label: String(u.year), value: u.value }; });
    var title = labourSeries === "unemp" ? "Tingkat pengangguran terbuka (%), Agustus" : "Tingkat kemiskinan (%), Maret";
    var cards = D.labour.map(function (l) {
      return '<article class="kpi"><p class="kpi-label">' + C.esc(l.label) + '</p><p class="kpi-value">' + C.esc(l.value) + '</p><p class="kpi-sub">' + C.esc(l.sub) + '</p><p class="kpi-src">Sumber: BPS, 2024</p></article>';
    }).join("");
    root.innerHTML =
      '<section>' + sectionHead("Tenaga Kerja", "Siapa bekerja, siapa menganggur, dan bagaimana upahnya.") +
      '<div class="kpi-grid">' + cards + '</div></section>' +
      '<section><div class="card"><h3>' + C.esc(title) + ', 2019–2024</h3>' +
        '<p class="btn-row" role="group" aria-label="Pilih deret">' +
        '<button type="button" class="chip' + (labourSeries === "unemp" ? ' active' : '') + '" data-labour="unemp">Pengangguran</button>' +
        '<button type="button" class="chip' + (labourSeries === "poverty" ? ' active' : '') + '" data-labour="poverty">Kemiskinan</button></p>' +
        C.lineChart(items, { unit: "%", digits: 2, color: labourSeries === "unemp" ? "#c8102e" : "#0e7c7b" }) +
        (labourSeries === "unemp"
          ? '<p>Pengangguran melonjak ke <strong>7,07%</strong> pada Agustus 2020, lalu turun tiap tahun hingga <strong>4,91%</strong> pada 2024 — terendah sejak 2019.</p>'
          : '<p>Kemiskinan sempat naik ke <strong>10,14%</strong> pada Maret 2021, lalu turun menjadi <strong>9,03%</strong> pada Maret 2024 (25,22 juta jiwa).</p>') +
        srcLine("Sumber: BPS — Sakernas (Agustus) dan Susenas (Maret).") + '</div></section>' +
      '<section class="card"><h3>Catatan</h3><ul class="bullets">' +
        '<li>Mayoritas pekerja Indonesia bekerja di sektor informal — sekitar <strong>59%</strong> dari yang bekerja.</li>' +
        '<li>Sektor yang paling banyak menyerap tenaga kerja: pertanian, perdagangan, dan industri pengolahan.</li>' +
        '<li>Upah minimum provinsi 2024 berkisar dari sekitar Rp2,0 juta hingga Rp5,1 juta per bulan, tertinggi di DKI Jakarta.</li>' +
      '</ul></section>';
    root.querySelectorAll("[data-labour]").forEach(function (b) {
      b.addEventListener("click", function () { labourSeries = b.getAttribute("data-labour"); renderLabour(root); });
    });
  }

  /* ---------- Harga ---------- */
  var priceMode = "yearly";

  function renderPrices(root) {
    var items, title;
    if (priceMode === "yearly") {
      items = D.inflationYearly.map(function (u) { return { label: String(u.year), value: u.value }; });
      title = "Inflasi tahunan (Desember, y-on-y), 2019–2024";
    } else {
      items = D.inflationMonthly2024.map(function (u) { return { label: u.month, value: u.value }; });
      title = "Inflasi bulanan 2024 (y-on-y)";
    }
    var chart = priceMode === "yearly"
      ? C.lineChart(items, { unit: "%", digits: 2, color: "#d98a04" })
      : C.barChart(items, { unit: "%", digits: 2, color: "#d98a04" });
    root.innerHTML =
      '<section>' + sectionHead("Harga", "Inflasi: seberapa cepat harga-harga naik.") +
      '<div class="kpi-grid">' +
        kpiCard({ label: "Inflasi Des 2024", value: "1,57%", sub: "y-on-y", source: "BPS, 2024" }) +
        kpiCard({ label: "Inflasi 2023", value: "2,61%", sub: "Des 2023, y-on-y", source: "BPS, 2023" }) +
        kpiCard({ label: "Tertinggi 2019–2024", value: "5,51%", sub: "Des 2022, y-on-y", source: "BPS, 2022" }) +
        kpiCard({ label: "Sasaran Bank Indonesia", value: "2,5% ±1%", sub: "sasaran inflasi 2024", source: "Bank Indonesia" }) +
      '</div></section>' +
      '<section><div class="card"><h3>' + C.esc(title) + '</h3>' +
        '<p class="btn-row" role="group" aria-label="Periode inflasi">' +
        '<button type="button" class="chip' + (priceMode === "yearly" ? ' active' : '') + '" data-price="yearly">Tahunan 2019–2024</button>' +
        '<button type="button" class="chip' + (priceMode === "monthly" ? ' active' : '') + '" data-price="monthly">Bulanan 2024</button></p>' +
        chart +
        '<p>Inflasi 2024 berada dalam sasaran Bank Indonesia (2,5% ± 1%) sepanjang tahun, ' +
        'setelah sempat 5,51% pada akhir 2022.</p>' +
        srcLine("Sumber: BPS, Indeks Harga Konsumen.") + '</div></section>' +
      '<section class="card"><h3>Apa yang menggerakkan harga?</h3><ul class="bullets">' +
        '<li><strong>Bahan makanan</strong> — kelompok penyumbang inflasi terbesar di 2024, terutama beras dan cabai pada awal tahun.</li>' +
        '<li><strong>Transportasi</strong> — tarif angkutan dan bahan bakar memengaruhi inflasi 2022–2023.</li>' +
        '<li><strong>Inflasi inti</strong> — di luar harga bergejolak dan harga diatur pemerintah — relatif stabil di kisaran 2% pada 2024.</li>' +
      '</ul></section>';
    root.querySelectorAll("[data-price]").forEach(function (b) {
      b.addEventListener("click", function () { priceMode = b.getAttribute("data-price"); renderPrices(root); });
    });
  }

  /* ---------- Tentang ---------- */
  function renderAbout(root) {
    root.innerHTML =
      '<section>' + sectionHead("Tentang NusaStat", "Dari mana angka-angka di situs ini berasal dan bagaimana membacanya.") +
      '<div class="card"><h3>Apa itu NusaStat?</h3>' +
      '<p>NusaStat adalah portal statistik Indonesia yang dibuat sebagai karya orisinal: ' +
      'desain, teks, dan grafiknya ditulis sendiri, dengan angka yang dirangkum dari publikasi resmi. ' +
      'Situs ini berjalan sepenuhnya dari berkas statis — tanpa server, tanpa akun, tanpa pelacakan.</p>' +
      '<h3>Sumber data</h3><ul class="bullets">' +
      '<li><strong>Badan Pusat Statistik (BPS)</strong> — Sensus Penduduk 2010 &amp; 2020, SUPAS 2015, Berita Resmi Statistik PDB, Sakernas, Susenas, dan publikasi Indeks Harga Konsumen. Tahun rujukan: 2019–2024.</li>' +
      '<li><strong>Bank Indonesia</strong> — sasaran inflasi 2024 (2,5% ± 1%).</li>' +
      '<li><strong>Bank Dunia</strong> — perbandingan PDB per kapita dalam dolar AS.</li>' +
      '</ul>' +
      '<h3>Cara membaca angka</h3><ul class="bullets">' +
      '<li>Angka dibulatkan ke satu atau dua desimal agar mudah dibaca; jumlah komponen yang dibulatkan bisa berbeda tipis dari totalnya.</li>' +
      '<li>“y-on-y” berarti dibandingkan dengan periode yang sama tahun sebelumnya.</li>' +
      '<li>Estimasi penduduk 2024 adalah estimasi pertengahan tahun BPS, bukan hasil sensus.</li>' +
      '</ul>' +
      '<h3>Terakhir diperbarui</h3><p>' + C.esc(D.updated) + '. Data mengacu pada publikasi BPS terbaru yang tersedia saat itu.</p>' +
      '</div></section>';
  }

  var RENDER = {
    "": renderHome,
    "penduduk": renderPopulation,
    "ekonomi": renderEconomy,
    "provinsi": renderProvinces,
    "tenaga-kerja": renderLabour,
    "harga": renderPrices,
    "tentang": renderAbout
  };

  function route() {
    var hash = window.location.hash || "#/";
    var id = hash.replace(/^#\/?/, "").split("/")[0];
    if (!RENDER[id]) id = "";
    var root = document.getElementById("page");
    RENDER[id](root);
    document.querySelectorAll(".nav-link").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-page") === id);
      if (a.getAttribute("data-page") === id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
  }

  function buildNav() {
    var nav = document.getElementById("main-nav");
    nav.innerHTML = PAGES.map(function (p) {
      return '<a class="nav-link" data-page="' + p.id + '" href="#/' + p.id + '">' + C.esc(p.label) + '</a>';
    }).join("");
  }

  return { route: route, buildNav: buildNav };
})();
