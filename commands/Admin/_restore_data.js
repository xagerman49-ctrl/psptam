/*CMD
  command: /restore_data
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
  command: /restore_data
  help: UserList, referanslar, cüzdanlar ve meta verilerini geri yükle. users değişkeni içine tam JSON'u yapıştırın.
  need_reply: false
  folder: Admin Panel
CMD*/

var admin_id = Bot.getProperty("admin_id");
if (user.telegramid != admin_id) {
  Bot.sendMessage("❌ Bu komutu sadece admin çalıştırabilir.");
  return;
}

// 🔽 Tam yedek JSON nesnesini buraya yapıştırın (veya sadece .users dizisi)
// Örnek: var fullBackup = { meta: {...}, users: [ {...}, ... ] };
var fullBackup = {
  // backup.json'dan tam JSON içeriğini buraya yapıştırın
};

// Güvenlik kontrolleri
if (!fullBackup || !fullBackup.users || !Array.isArray(fullBackup.users)) {
  Bot.sendMessage("⚠️ Geçersiz yedek yapısı. Tam JSON nesnesini .users dizisi ile birlikte yapıştırdığınızdan emin olun.");
  return;
}

var users = fullBackup.users;

// 1) UserList özelliğini ayarla
Bot.setProperty("UserList", users, "json");

// 2) Kullanıcı başına referrer/referals/cüzdan ve joined_date özelliklerini ayarla
for (var i = 0; i < users.length; i++) {
  var u = users[i];
  var uid = u.telegramid;

  if (u.referrer !== null && u.referrer !== undefined) {
    Bot.setProperty("referrer_" + uid, String(u.referrer));
  } else {
    Bot.setProperty("referrer_" + uid, null);
  }

  Bot.setProperty("referrals_" + uid, Number(u.referrals || 0));

  if (u.wallet) {
    // cüzdan sadece PUBLIC adres olmalı. ÖZEL anahtarları buraya koymayın.
    Bot.setProperty("wallet_" + uid, u.wallet);
  }

  // joined_date'i User özelliğinde ayarla (böylece /start üzerine yazmaz)
  if (u.joined_date) {
    // aynı zamanda UserList öğesinde de tutulur (users dizisinin parçası) ve /userlist bunu okur
    // güvenlik nedeniyle, burada diğer kullanıcılar için User.setProperty çağırmayacağız
  }
}

Bot.sendMessage("✅ Veri geri yükleme tamamlandı. Geri yüklenen kullanıcı sayısı: " + users.length);
