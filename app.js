const materials = [
  { id: "mengenal-tauhid", title: "Mengenal tauhid", category: "tauhid", label: "Dasar tauhid", summary: "Pengantar tentang keesaan Allah dan cara menelusuri rujukannya.", goal: "Mengenali tema tauhid dalam bahan belajar dan menemukan rujukan yang digunakan.", body: ["Tauhid adalah topik utama dalam rancangan TauhidSpace. Surah Al-Ikhlas ayat 1 menyatakan bahwa Allah Maha Esa. Ayat-ayat berikutnya dalam surah yang sama menjelaskan keunikan Allah.", "Saat mempelajari topik ini, baca ayat beserta konteks dan penjelasan yang dapat dipertanggungjawabkan. Jangan menyimpulkan persoalan yang lebih luas dari satu kutipan saja."], practice: "Buka rujukan Surah Al-Ikhlas, catat bagian yang menjadi dasar materi, lalu tanyakan istilah yang belum dipahami kepada pengajar.", takeaway: "Pahami sumber dan konteks sebelum membuat kesimpulan.", references: [{ title: "Qur’an Kemenag, Surah Al-Ikhlas 112:1–4", url: "https://quran.kemenag.go.id/quran/per-ayat/surah/112?from=1&to=4" }] },
  { id: "mengenal-iman", title: "Mengenal iman", category: "iman", label: "Dasar keimanan", summary: "Mengenal enam pokok iman sebagaimana disebut dalam hadis Jibril.", goal: "Menyebutkan enam pokok iman dan mengetahui sumber pembahasannya.", body: ["Dalam hadis Jibril, iman dijelaskan melalui keyakinan kepada Allah, malaikat, kitab-kitab, rasul-rasul, hari akhir, serta takdir baik dan buruk. Daftar ini menjadi pengantar belajar, bukan pengganti penjelasan guru.", "Pelajari tiap pokok secara bertahap. Catat pertanyaan, periksa rujukan, dan mintalah penjelasan ketika menemukan istilah yang belum jelas."], practice: "Cocokkan catatan enam pokok iman dengan hadis Jibril pada sumber rujukan, lalu diskusikan istilah yang memerlukan penjelasan.", takeaway: "Gunakan daftar pokok iman sebagai peta belajar awal.", references: [{ title: "Sahih Muslim, hadis Jibril 8a", url: "https://sunnah.com/muslim:8a" }] },
  { id: "iman-dan-perilaku", title: "Iman dan perilaku sehari-hari", category: "iman", label: "Dasar keimanan", summary: "Menghubungkan pembelajaran iman dengan refleksi perilaku tanpa menghakimi orang lain.", goal: "Merefleksikan hubungan materi belajar dan tindakan sehari-hari.", body: ["Rancangan TauhidSpace mengajak pelajar membahas hubungan iman dan perilaku. Gunakan materi sebagai kesempatan untuk refleksi diri, bukan alat untuk menilai atau memberi label kepada orang lain.", "Pilih satu situasi sederhana, seperti menyampaikan informasi dengan jujur atau menjaga adab saat berdiskusi. Bahas contoh tersebut bersama pengajar dengan merujuk bahan ajar yang telah ditinjau."], practice: "Tuliskan satu tindakan yang ingin diperbaiki dan satu pertanyaan untuk dibahas bersama pengajar.", takeaway: "Refleksi belajar berfokus pada perbaikan diri dan sikap hormat.", references: [] },
  { id: "memeriksa-informasi", title: "Memeriksa informasi agama", category: "digital", label: "Literasi digital", summary: "Langkah sederhana untuk menelusuri sumber, konteks, dan penulis sebelum membagikan informasi.", goal: "Mempraktikkan pemeriksaan sumber sebelum meneruskan informasi.", body: ["Informasi agama di internet dapat beredar tanpa sumber atau konteks yang cukup. Rancangan proyek ini menganjurkan pengguna untuk memeriksa asal informasi sebelum mempercayai dan membagikannya.", "Cari sumber asli, periksa siapa yang menerbitkan, baca konteks lengkap, dan bandingkan dengan rujukan tepercaya. Jika belum dapat memastikan, jangan teruskan informasinya."], practice: "Pilih satu unggahan publik, telusuri sumber asalnya, lalu catat bagian yang sudah terverifikasi dan yang masih belum jelas.", takeaway: "Tunda berbagi bila sumber atau konteks belum jelas.", references: [] },
  { id: "ai-bertanggung-jawab", title: "Menggunakan AI dengan bertanggung jawab", category: "digital", label: "Literasi digital", summary: "Memahami batas AI saat mencari dan merangkum informasi keagamaan.", goal: "Membedakan bantuan teknis AI dari otoritas keagamaan.", body: ["AI dapat membantu menyusun kata kunci atau merangkum teks, tetapi jawabannya dapat keliru atau kehilangan konteks. Karena itu, keluaran AI bukan fatwa dan tidak menggantikan guru, ulama, atau lembaga yang kompeten.", "Periksa setiap klaim ke sumber aslinya. Jangan mengutip jawaban AI sebagai rujukan. Catat bila AI digunakan dan mintalah tinjauan manusia sebelum materi diterbitkan."], practice: "Bandingkan ringkasan AI dengan sumber yang dikutip. Tandai informasi yang tidak ditemukan pada sumber dan jangan gunakan sebelum diperiksa.", takeaway: "Gunakan AI sebagai alat bantu, bukan sumber otoritatif.", references: [] },
  { id: "adab-perbedaan", title: "Adab saat berbeda pendapat", category: "digital", label: "Literasi digital", summary: "Cara berdiskusi dengan santun dan berhati-hati ketika menjumpai perbedaan.", goal: "Menerapkan sikap santun saat berdiskusi di ruang digital.", body: ["Rancangan proyek mendorong bahasa yang santun dan tidak merendahkan kelompok lain. Ketika menjumpai perbedaan, pahami konteks pernyataan dan hindari menyebarkan potongan informasi yang mengubah maksudnya.", "Jika pembahasan menyentuh persoalan khusus atau diperselisihkan, jangan menyederhanakan jawabannya. Arahkan pertanyaan kepada guru agama atau ahli yang kompeten."], practice: "Sebelum membalas sebuah unggahan, ringkas pendapat lawan bicara dengan adil dan periksa apakah sumber yang dibahas tersedia.", takeaway: "Jaga adab dan akui batas pemahaman diri.", references: [] }
];

const faqItems = [
  { q: "Apakah TauhidSpace menggantikan guru agama?", a: "Tidak. Situs ini dirancang sebagai media belajar pendamping. Untuk penjelasan khusus, tanyakan kepada guru agama atau ahli yang kompeten." },
  { q: "Apakah materi di prototipe ini sudah diverifikasi?", a: "Belum. Contoh topik berstatus draf. Materi agama, kutipan, dan rujukannya perlu diperiksa oleh orang yang kompeten sebelum diterbitkan." },
  { q: "Bagaimana cara memeriksa informasi yang ditemukan online?", a: "Periksa siapa yang menerbitkan informasi, telusuri sumber aslinya, baca konteksnya, lalu tahan diri untuk tidak membagikan hal yang belum jelas." },
  { q: "Apakah kuis menentukan tingkat keimanan?", a: "Tidak. Kuis hanya latihan tentang literasi sumber dan tidak menilai keimanan seseorang." }
];

const quizQuestions = [
  { text: "Kamu menemukan kutipan agama tanpa nama sumber. Apa langkah awal yang paling bertanggung jawab?", options: ["Langsung membagikannya", "Mencari sumber asli dan konteksnya", "Menganggapnya benar karena sering muncul"], answer: 1, explanation: "Menelusuri sumber dan konteks membantu menghindari penyebaran informasi yang keliru." },
  { text: "Sebuah unggahan menyebut pendapat seseorang sebagai fakta. Apa yang perlu diperiksa?", options: ["Jumlah tanda suka", "Akun yang membagikan saja", "Sumber, konteks, dan siapa yang menyampaikan"], answer: 2, explanation: "Popularitas unggahan tidak membuktikan kebenarannya. Periksa sumber dan konteks." },
  { text: "Kamu belum dapat memastikan kebenaran sebuah informasi. Apa pilihan yang lebih aman?", options: ["Tunda membagikan sampai jelas", "Bagikan dengan judul sensasional", "Hapus nama sumber agar ringkas"], answer: 0, explanation: "Menunda berbagi memberi waktu untuk memeriksa informasi terlebih dahulu." }
];

const materialList = document.querySelector("#material-list");
const searchInput = document.querySelector("#material-search");
const categoryFilter = document.querySelector("#category-filter");
const materialCount = document.querySelector("#material-count");
const materialEmpty = document.querySelector("#material-empty");

function renderMaterials() {
  const query = searchInput.value.trim().toLocaleLowerCase("id-ID");
  const category = categoryFilter.value;
  const matches = materials.filter((item) => {
    const textMatch = `${item.title} ${item.summary} ${item.label}`.toLocaleLowerCase("id-ID").includes(query);
    return textMatch && (category === "all" || item.category === category);
  });
  materialCount.textContent = `${matches.length} materi ditampilkan`;
  materialEmpty.hidden = matches.length > 0;
  materialList.innerHTML = matches.map((item) => {
    const number = String(materials.indexOf(item) + 1).padStart(2, "0");
    return `<article class="material-item">
      <span class="material-index" aria-hidden="true">${number}</span>
      <div class="material-title"><span class="material-category">${item.label}</span><h3>${item.title}</h3><span class="draft-label">Draf, perlu ditinjau</span></div>
      <p>${item.summary}</p>
      <button class="read-button" type="button" data-title="${item.title}">Baca draf</button>
    </article>`;
  }).join("");
}

searchInput.addEventListener("input", renderMaterials);
categoryFilter.addEventListener("change", renderMaterials);
renderMaterials();

const articleDialog = document.querySelector("#article-dialog");
materialList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-title]");
  if (!button) return;
  const item = materials.find((material) => material.title === button.dataset.title);
  if (!item) return;
  document.querySelector("#article-dialog-category").textContent = item.label;
  document.querySelector("#article-dialog-title").textContent = item.title;
  document.querySelector("#article-dialog-summary").textContent = item.summary;
  articleDialog.showModal();
});
articleDialog.querySelector(".dialog-close").addEventListener("click", () => articleDialog.close());
articleDialog.querySelector("a[href='#kuis']").addEventListener("click", () => articleDialog.close());

const faqList = document.querySelector("#faq-list");
const faqSearch = document.querySelector("#faq-search");
const faqEmpty = document.querySelector("#faq-empty");
function renderFaq() {
  const query = faqSearch.value.trim().toLocaleLowerCase("id-ID");
  const matches = faqItems.filter((item) => `${item.q} ${item.a}`.toLocaleLowerCase("id-ID").includes(query));
  faqEmpty.hidden = matches.length > 0;
  faqList.innerHTML = matches.map((item) => `<details class="faq-item"><summary>${item.q}</summary><div class="faq-answer"><p>${item.a}</p></div></details>`).join("");
}
faqSearch.addEventListener("input", renderFaq);
renderFaq();

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Buka menu" : "Tutup menu");
  primaryNav.classList.toggle("is-open", !isOpen);
});
primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu");
    primaryNav.classList.remove("is-open");
  }
});

const quizCard = document.querySelector("#quiz-card");
let currentQuestion = 0;
let correctAnswers = 0;
let answeredCurrent = false;

function renderQuiz(result = "") {
  if (currentQuestion >= quizQuestions.length) {
    const score = correctAnswers;
    quizCard.innerHTML = `<p class="eyebrow">Latihan selesai</p><h3>Kamu menjawab ${score} dari ${quizQuestions.length} soal dengan benar.</h3><p class="quiz-feedback">Hasil ini hanya latihan literasi digital, bukan penilaian keimanan.</p><button class="quiz-restart" type="button">Ulangi kuis</button>`;
    quizCard.querySelector(".quiz-restart").addEventListener("click", () => {
      currentQuestion = 0;
      correctAnswers = 0;
      renderQuiz();
    });
    return;
  }
  const item = quizQuestions[currentQuestion];
  const options = item.options.map((option, index) => `<label class="quiz-option"><input type="radio" name="quiz-answer" value="${index}"><span>${option}</span></label>`).join("");
  quizCard.innerHTML = `<div class="quiz-meta"><span>Soal ${currentQuestion + 1} dari ${quizQuestions.length}</span><span>Latihan literasi digital</span></div><h3>${item.text}</h3><form class="quiz-form"><div class="quiz-options">${options}</div><div class="quiz-actions"><button class="button button-primary" type="submit">Periksa jawaban</button></div></form><p class="quiz-feedback" role="status">${result}</p>`;
  const form = quizCard.querySelector(".quiz-form");
  form.addEventListener("change", () => { answeredCurrent = false; });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (answeredCurrent) {
      currentQuestion += 1;
      answeredCurrent = false;
      renderQuiz();
      return;
    }
    const selected = form.querySelector("input[name='quiz-answer']:checked");
    const feedback = quizCard.querySelector(".quiz-feedback");
    if (!selected) {
      feedback.textContent = "Pilih satu jawaban sebelum melanjutkan.";
      return;
    }
    const isCorrect = Number(selected.value) === item.answer;
    if (isCorrect) correctAnswers += 1;
    form.querySelectorAll("input[name='quiz-answer']").forEach((input) => { input.disabled = true; });
    feedback.textContent = `${isCorrect ? "Tepat." : "Belum tepat."} ${item.explanation}`;
    const submit = form.querySelector("button[type='submit']");
    submit.textContent = currentQuestion === quizQuestions.length - 1 ? "Lihat hasil" : "Soal berikutnya";
    answeredCurrent = true;
  });
}
renderQuiz();
