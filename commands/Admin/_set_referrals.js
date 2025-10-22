/*CMD
  command: /set_referrals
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
  command: /set_referrals
  help: Bir kullanıcının referans sayısını ayarlayın (Sadece Admin)
  need_reply: false
  folder: Admin Panel
CMD*/

var ADMIN_ID = Bot.getProperty("admin_id"); // Admin ID
if (user.telegramid != ADMIN_ID) {
  Bot.sendMessage("❌ Bu komutu yalnızca admin çalıştırabilir.");
  return;
}

// params format: USER_ID NEW_REF_COUNT
var parts = params.split(" ");
if (parts.length < 2) {
  Bot.sendMessage("⚠️ Kullanım: `/set_referrals USER_ID YENI_SAYI`\nÖrnek: `/set_referrals 6039838340 5`", { parse_mode: "Markdown" });
  return;
}

var target_id = parseInt(parts[0]);
var new_count = parseInt(parts[1]);

if (isNaN(target_id) || isNaN(new_count) || new_count < 0) {
  Bot.sendMessage("⚠️ Lütfen geçerli sayılar girin. Referans sayısı negatif olamaz.");
  return;
}

// Yeni referans sayısını ayarla
Bot.setProperty("referrals_" + target_id, new_count, "integer");

Bot.sendMessage("✅ Kullanıcı `" + target_id + "` referans sayısı `" + new_count + "` olarak güncellendi.", { parse_mode: "Markdown" });

// Kullanıcıyı bilgilendir (isteğe bağlı)
Bot.sendMessageToChatWithId(target_id, "⚠️ Referans sayınız admin tarafından `" + new_count + "` olarak güncellendi.", { parse_mode: "Markdown" });
