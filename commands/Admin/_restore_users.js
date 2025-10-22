/*CMD
  command: /restore_users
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
  command: /restore_users
  help: Dışa aktarılmış yedekten tüm kullanıcı verilerini geri yükle
  need_reply: false
  folder: Admin Panel
CMD*/

var admin_id = Bot.getProperty("admin_id");
if (user.telegramid != admin_id) {
  Bot.sendMessage("❌ Bu komutu sadece admin çalıştırabilir.");
  return;
}

// 🔽 Dışa aktarılmış users dizisini aşağıya yapıştırın 🔽



// 🔼 Yapıştırılan verinin sonu 🔼


// ✅ Verileri geri yükleme
if (!users || !Array.isArray(users)) {
  Bot.sendMessage("⚠️ Scriptte kullanıcı verisi bulunamadı!");
  return;
}

// 1️⃣ UserList'i ayarla
Bot.setProperty("UserList", users, "json");

// 2️⃣ Referrerları ayarla
for (var i = 0; i < users.length; i++) {
  var u = users[i];
  if (u.referrer) {
    Bot.setProperty("referrer_" + u.telegramid, u.referrer);
  }
}

// 3️⃣ Bakiyeleri ayarla (doğru şekilde)
for (var i = 0; i < users.length; i++) {
  var u = users[i];
  var res = Libs.ResourcesLib.anotherUserRes("balance", u.telegramid);
  res.set(u.balance); // ✅ bakiyeyi geri yükler (eklemez)
}

Bot.sendMessage("✅ Geri yükleme tamamlandı!\n👥 Geri yüklenen kullanıcı sayısı: " + users.length + "\n💰 Bakiyeler ve referanslar başarıyla ayarlandı.");
