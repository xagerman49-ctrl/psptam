/*CMD
  command: /ban
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Admin
  answer: *Send the user's Telegram ID to ban?*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/*CMD
  command: /ban
  help: Bir kullanıcıyı Telegram ID ile engelle (sadece admin)
  need_reply: true
  folder: Admin
  answer: Lütfen engellenecek kullanıcı ID'sini girin:
CMD*/

var admin_id = Bot.getProperty("admin_id"); // 🔒 Admin Telegram ID

if (user.telegramid != ADMIN_ID) {
  Bot.sendMessage("⛔ Bu komutu sadece admin kullanabilir.");
  return;
}

var idForBan = message;

if (!idForBan || isNaN(idForBan)) {
  Bot.sendMessage("⚠️ Lütfen geçerli bir sayısal kullanıcı ID'si girin.");
  return;
}

if (user.telegramid == idForBan) {
  Bot.sendMessage("⚠️ Kendinizi engelleyemezsiniz!");
  return;
}

Bot.blockChat(idForBan);
Bot.sendMessage("✅ Kullanıcı başarıyla engellendi: `" + idForBan + "`", { parse_mode: "Markdown" });
