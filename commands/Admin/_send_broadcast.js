/*CMD
  command: /send_broadcast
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
  command: /send_broadcast
  help: Admin anons mesajını gönder
  need_reply: false
  folder: Admin Panel
CMD*/

var admin_id = Bot.getProperty("admin_id");

if (user.telegramid != admin_id) {
  Bot.sendMessage("❌ Bu komutu sadece admin kullanabilir.");
  return;
}

var msg = User.getProperty("broadcast_message");
if (!msg) {
  Bot.sendMessage("⚠️ Gönderecek mesaj bulunamadı.");
  return;
}

var users = Bot.getProperty("UserList", []);
if (!Array.isArray(users) || users.length === 0) {
  Bot.sendMessage("🚫 Kullanıcı bulunamadı.");
  return;
}

Bot.sendMessage("📨 Mesaj gönderimi başlatıldı... (" + users.length + " kullanıcı)");

// 🔄 Mesajı herkese gönder
var sent = 0;
for (var i = 0; i < users.length; i++) {
  try {
    Bot.sendMessageToChatWithId(users[i].telegramid, "📢 *Duyuru:*\n\n" + msg);
    sent++;
  } catch (e) {
    // hata alırsa geç
  }
}

// ✅ Sonuç raporu
Bot.sendMessage("✅ Duyuru gönderildi: " + sent + "/" + users.length + " kullanıcıya.", { parse_mode: "Markdown" });
