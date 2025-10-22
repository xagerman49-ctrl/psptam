/*CMD
  command: /export_full
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/*CMD
  command: /export_full
  help: Tüm bot verilerini dışa aktar (sadece admin). Parçalanmış JSON üretir, güvenli şekilde kaydetmelisiniz.
  need_reply: false
  folder: Admin Panel
CMD*/

var admin_id = Bot.getProperty("admin_id");
if (user.telegramid != admin_id) {
  Bot.sendMessage("❌ Bu komutu sadece admin kullanabilir.");
  return;
}

// 1) Kullanıcı listesini topla
var users = Bot.getProperty("UserList", []);
if (!Array.isArray(users)) users = [];

// 2) Kullanıcı başına detayları topla: bakiye, referans, referans sayısı, cüzdan_... (varsa)
var exportArr = [];
for (var i = 0; i < users.length; i++) {
  var u = users[i];
  var uid = u.telegramid;

  // bakiye (try/catch ile güvenli)
  var bal = 0;
  try {
    bal = Libs.ResourcesLib.anotherUserRes("balance", uid).value();
  } catch (e) {
    bal = 0;
  }

  // referans ve referans sayısı ile cüzdan (eğer cüzdan "wallet_<id>" olarak saklanıyorsa)
  var referrer = Bot.getProperty("referrer_" + uid);
  var referralsCount = Bot.getProperty("referrals_" + uid) || 0;
  var wallet = Bot.getProperty("wallet_" + uid) || null; // farklı ise anahtar adını ayarlayın

  exportArr.push({
    telegramid: uid,
    username: u.username || "",
    first_name: u.first_name || "",
    joined_date: u.joined_date || (User.getProperty("joined_date") || ""),
    balance: Number(Number(bal).toFixed(8)), // ondalıkları koru
    referrer: referrer === undefined ? null : String(referrer),
    referrals: Number(referralsCount),
    wallet: wallet // UYARI: özel anahtarları buraya aktarmayın. Sadece genel adres olmalı.
  });
}

// 3) Yedeklemek istediğiniz diğer bot düzeyi özellikleri topla (örnek anahtarlar)
var meta = {
  bot_name: Bot.getProperty("bot_name") || Bot.getProperty("botUsername") || "",
  admin_id: admin_id,
  admin_wallet: Bot.getProperty("admin_wallet") || null,
  created_at: new Date().toISOString(),
  users_count: exportArr.length
};

// 4) Son nesneyi oluştur
var fullBackup = {
  meta: meta,
  users: exportArr
};

// 5) JSON'u stringle ve güvenli mesaj boyutlarına böl (≈3500 karakter/şerit)
var jsonStr = JSON.stringify(fullBackup, null, 2);
var chunkSize = 3500;
var chunks = [];
for (var p = 0; p < jsonStr.length; p += chunkSize) {
  chunks.push(jsonStr.substring(p, p + chunkSize));
}

// 6) Şeritleri admin'e talimatlarla gönder
Bot.sendMessage("🧾 TAM DIŞA AKTARIM HAZIR\n\n*Önemli:* Aşağıdaki TÜM mesajları sırasıyla kopyalayın ve tek bir dosyaya kaydedin (örn. backup.json). Ardından dosyayı şifreleyin (7zip / VeraCrypt / GPG) ve çevrimdışı / bulutta şifreli şekilde saklayın.\n\nToplam şerit sayısı: " + chunks.length, { parse_mode: "Markdown" });

for (var i = 0; i < chunks.length; i++) {
  // kopyalamanın güvenli olması için kod bloğuna sar
  Bot.sendMessage("---- ŞERİT " + (i+1) + "/" + chunks.length + " ----\n\n<code>" + chunks[i] + "</code>", { parse_mode: "HTML" });
}

Bot.sendMessage("✅ Dışa aktarma tamamlandı. Dosyayı kaydettikten sonra, şeritleri birleştirip JSON'u yerel olarak doğrulayın.");
