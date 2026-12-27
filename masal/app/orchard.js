(() => {
  const body = document.body;
  const garden = document.getElementById("garden");
  const apples = [...document.querySelectorAll(".apple-hit")];
  const title = document.getElementById("storyTitle");
  const subtitle = document.getElementById("storySubtitle");
  const caption = document.getElementById("sceneCaption");
  const copy = document.getElementById("storyCopy");
  const art = document.getElementById("sceneArt");
  const book = document.querySelector(".storybook");
  const controls = document.querySelector(".scene-controls");
  const dots = [...document.querySelectorAll("#sceneDots button")];
  const audio = document.getElementById("hocaAudio");
  const mediaLibrary = document.getElementById("mediaLibrary");
  const playerTitle = document.getElementById("playerTitle");
  const playerNote = document.getElementById("playerNote");
  const listen = document.getElementById("listenButton");
  const playerCard = document.querySelector(".player-card");
  const continueButton = document.getElementById("continueButton");
  let selectedApple = null, scene = 0, selected = "keloglan";

  const scenes = [
    { caption: "Keloğlan, yıldızların altında saraya doğru yola çıktı.", text: "Keloğlan sarayın kapısına vardığında, kralın üç zorlu sınavını duyurduğunu öğrendi. Başkaları kılıçlarını parlatırken o, cebindeki küçük aynayı ve annesinin öğüdünü hatırladı: ‘Önce iyi dinle, sonra düşün.’", className: "scene-one" },
    { caption: "İlk sınavda herkes karanlık bahçede kayboldu.", text: "Keloğlan acele etmedi. Ay ışığının su birikintilerindeki yansımasını izledi ve gizli kapıyı buldu. Dikkatle bakınca, yolun saklı işaretleri ortaya çıktı.", className: "scene-two" },
    { caption: "Kral, Keloğlan’ın cesaretini ve aklını takdir etti.", text: "Son sınavda Keloğlan rakibine yardım etmeyi seçti. Kral onun dürüst kalbine hayran kaldı ve sarayda herkes birlikte kutlama yaptı.", className: "scene-three" }
  ];
  const stories = {
    keloglan: { title: "Keloğlan ve Ay Işığı Yarışı", subtitle: "Aklını ve kalbini birlikte kullanan Keloğlan’ın masalı.", kind: "story" },
    hoca: { title: "Nasrettin Hoca’nın Masalları", subtitle: "Hoca ve eşeğiyle yıldızların altında huzurlu bir yolculuk.", kind: "hoca" },
    prenses: { title: "Pamuk Prenses’in Şatosu", subtitle: "Ormanın içindeki ışıklı şato yeni bir masala açılıyor.", kind: "soon" },
    ninni: { title: "Ninni Bahçesi", subtitle: "Yüklediğin ninniler ve uyku şarkıları burada çalıyor.", kind: "ninni" },
    games: { title: "Masal Bahçesi Oyunları", subtitle: "Masallardan çıkan küçük oyunlar burada buluşacak.", kind: "soon" },
    baris: { title: "7’den 70’e Masallar", subtitle: "Eklediğin yeni masallar burada, resimli bir dinleme listesinde.", kind: "baris" }
  };
  const playlists = {
    ninni: [
      { title: "Rüyalar Sana Sarılsın", note: "Yumuşak uyku şarkısı", src: "ninni-ruyalar.mp3" },
      { title: "Bebekler İçin Uyku Müzikleri", note: "Kango Çocuk · Sakinleştirici uyku melodileri", src: "ninni-kango.mp3" }
    ],
    baris: [
      { title: "Krallık ve Papatya Tacı", note: "Seslendirme · Sena", src: "story-daisy-sena.mp3" },
      { title: "Zamanın Gizli Nehri", note: "Bölüm 1 · Nehrin çağrısı", src: "story-time-1.mp3" },
      { title: "Zamanın Gizli Nehri", note: "Bölüm 2 · Eski köprünün sırrı", src: "story-time-2.mp3" },
      { title: "Zamanın Gizli Nehri", note: "Bölüm 3 · Eve dönüş", src: "story-time-3.mp3" }
    ]
  };

  function paintScene() {
    const data = scenes[scene];
    art.classList.remove("scene-one", "scene-two", "scene-three", "scene-changed");
    void art.offsetWidth;
    art.classList.add(data.className, "scene-changed");
    caption.textContent = data.caption;
    copy.textContent = data.text;
    dots.forEach((dot, i) => dot.classList.toggle("selected", i === scene));
    document.getElementById("continueButton").innerHTML = scene === 2 ? "Masalı baştan gör <span>↻</span>" : "Sonraki sahne <span>→</span>";
  }

  function renderPlaylist(key, pick) {
    mediaLibrary.replaceChildren();
    if(key === "baris" && window.renderFamilyStories){window.renderFamilyStories(mediaLibrary,pick);mediaLibrary.hidden=false;return;}
    const tracks = playlists[key] || [];
    tracks.forEach((track, i) => {
      if(Number.isInteger(pick)&&i!==pick)return;
      if(key === "baris" && (i === 0 || i === 1)) { const heading=document.createElement("h3");heading.className="playlist-heading";heading.textContent=i===0?"🌼 Krallık ve Papatya Tacı · Sena":"⏳ Zamanın Gizli Nehri · Sırasıyla dinle";mediaLibrary.append(heading); }

      const card = document.createElement("article");
      card.className = "audio-card";
      const head = document.createElement("div");
      head.className = "audio-card-head";
      const orb = document.createElement("span");
      orb.className = "audio-card-orb";
      orb.textContent = key === "ninni" ? "☾" : "♫";
      const text = document.createElement("div");
      text.className = "audio-card-text";
      const name = document.createElement("strong");
      name.textContent = track.title;
      const note = document.createElement("small");
      note.textContent = track.note;
      text.append(name, note);
      head.append(orb, text);
      const player = document.createElement("audio");
      player.controls = true;
      player.preload = "metadata";
      player.src = track.src;
      player.setAttribute("aria-label", `${track.title} — ${track.note}`);
      player.addEventListener("play", () => {
        document.querySelectorAll(".media-library audio").forEach(other => { if (other !== player) other.pause(); });
        audio.pause();
      });
      card.append(head, player);
      mediaLibrary.append(card);
    });
    if (key === "ninni") {
      const note = document.createElement("p");
      note.className = "instrumental-note";
      note.textContent = "Sözsüz, özel uyku ezgilerini de sonraki aşamada bu bölüme ekleyeceğiz.";
      mediaLibrary.append(note);
    }
    mediaLibrary.hidden = false;
  }

  function openStory(key, pick) {
    selected = key;
    const data = stories[key];
    title.textContent = data.title;
    subtitle.textContent = data.subtitle;
    playerCard.hidden = data.kind === "ninni" || data.kind === "baris";
    continueButton.hidden = data.kind !== "story";
    scene = 0;
    mediaLibrary.hidden = true;
    mediaLibrary.replaceChildren();
    if (key === "keloglan") {
      book.style.display = "";
      controls.style.display = "";
      copy.style.display = "";
      book.setAttribute("aria-label", "Keloğlan masalından resimli sahneler");
      paintScene();
    } else {
      book.style.display = "none";
      controls.style.display = "none";
      copy.style.display = data.kind === "ninni" || data.kind === "baris" ? "none" : "";
      if (data.kind === "hoca") copy.textContent = "Nasrettin Hoca’nın kısa uyku masalı kaydı hazır. Yeni kayıtlar geldikçe bu sayfaya ekleyeceğiz.";
      else if (data.kind === "soon") copy.textContent = "Bu bölümün masalını, resimlerini ve ses dosyalarını ekledikçe elmanın sayfası burada büyüyecek.";
      if (data.kind === "ninni" || data.kind === "baris") renderPlaylist(key,pick);
    }
    if (data.kind === "hoca") {
      playerTitle.textContent = "Nasrettin Hoca masal kaydı";
      playerNote.textContent = "Kısa masal ses kaydı.";
      listen.disabled = false;
      listen.textContent = "▶ Dinle";
    } else if (data.kind === "soon") {
      playerTitle.textContent = "Yeni sesler hazırlanıyor";
      playerNote.textContent = "Bu masalın kayıtları ve resimleri hazırlandıkça eklenecek.";
      listen.disabled = true;
      listen.textContent = "Yakında";
    } else {
      playerTitle.textContent = "Keloğlan masalının seslendirmesi";
      playerNote.textContent = "Keloğlan MP3 kaydı eklendiğinde resimler sesle eşleşecek.";
      listen.disabled = true;
      listen.textContent = "Yakında";
    }
    body.classList.add("story-open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  apples.forEach(apple => apple.addEventListener("click", () => {
    if (body.classList.contains("story-open")) return;
    selectedApple = apple;
    apple.classList.add("is-falling");
    garden.classList.add("apple-picked");
    window.setTimeout(() => openStory(apple.dataset.story), 650);
  }));
  function backToGarden() {
    audio.pause();
    audio.currentTime = 0;
    mediaLibrary.querySelectorAll("audio").forEach(a => { a.pause(); a.currentTime = 0; });
    body.classList.remove("story-open");
    garden.classList.remove("apple-picked");
    if (selectedApple) selectedApple.classList.remove("is-falling");
    selectedApple = null;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  window.MasalOrchard={open:openStory,close:backToGarden};
  document.getElementById("backButton").addEventListener("click", backToGarden);
  document.getElementById("prevScene").addEventListener("click", () => { if (selected === "keloglan") { scene = (scene + 2) % 3; paintScene(); } });
  document.getElementById("nextScene").addEventListener("click", () => { if (selected === "keloglan") { scene = (scene + 1) % 3; paintScene(); } });
  document.getElementById("continueButton").addEventListener("click", () => { if (selected === "keloglan") { scene = (scene + 1) % 3; paintScene(); } });
  dots.forEach((dot, i) => dot.addEventListener("click", () => { if (selected === "keloglan") { scene = i; paintScene(); } }));
  listen.addEventListener("click", async () => {
    if (selected !== "hoca") return;
    try {
      if (audio.paused) { await audio.play(); listen.textContent = "⏸ Duraklat"; }
      else { audio.pause(); listen.textContent = "▶ Dinle"; }
    } catch { playerNote.textContent = "Ses açılamadı. Sayfayı yenileyip yeniden deneyebilirsin."; }
  });
  audio.addEventListener("ended", () => { listen.textContent = "▶ Tekrar dinle"; });
  audio.addEventListener("pause", () => { if (selected === "hoca" && !audio.ended) listen.textContent = "▶ Dinle"; });
  audio.addEventListener("play", () => mediaLibrary.querySelectorAll("audio").forEach(a => a.pause()));
  document.getElementById("nightMode").addEventListener("click", () => body.classList.toggle("night"));
  document.getElementById("ambience").addEventListener("click", () => openStory("ninni"));
  document.getElementById("volumeNinni").addEventListener("click", () => openStory("ninni"));
  document.getElementById("sleepNinni").addEventListener("click", () => openStory("ninni"));
})();
