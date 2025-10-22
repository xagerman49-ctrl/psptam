/*CMD
  command: /unban
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Admin
  answer: *Send The User's Telegram ID to Unban*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/*CMD
  command: /unban
  help: Telegram ID ile kullanıcı engelini kaldır (sadece admin)
  need_reply: true
  folder: Admin
  answer: Lütfen engeli kaldırılacak kullanıcı ID'sini girin:
CMD*/

var admin_id = Bot.getProperty("admin_id"); // 🔒 Admin Telegram ID

if (user.telegramid != ADMIN_ID) {
  Bot.sendMessage("⛔ Bu komutu sadece admin kullanabilir.");
  return;
}

var idForUnBan = message;

if (!idForUnBan || isNaN(idForUnBan)) {
  Bot.sendMessage("⚠️ Lütfen geçerli bir sayısal kullanıcı ID'si girin.");
  return;
}

if (user.telegramid == idForUnBan) {
  Bot.sendMessage("⚠️ Kendinizin engelini kaldıramazsınız!");
  return;
}

Bot.unblockChat(idForUnBan);
Bot.sendMessage("✅ Kullanıcının engeli başarıyla kaldırıldı: `" + idForUnBan + "`", { parse_mode: "Markdown" });
