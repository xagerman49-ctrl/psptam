/*CMD
  command: /broadcast
  help: 
  need_reply: true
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
  command: /broadcast
  help: Tüm kullanıcılara duyuru gönder (sadece admin)
  need_reply: true
  answer: "📢 Göndermek istediğin mesajı yaz:"
  keyboard: 
  folder: Admin Panel
  aliases: 📢 anons,🗣️ duyuru
CMD*/

var admin_id = Bot.getProperty("admin_id");

// ✅ Sadece admin erişebilir
if (user.telegramid != admin_id) {
  Bot.sendMessage("❌ Bu komutu sadece admin kullanabilir.");
  return;
}

User.setProperty("broadcast_message", message, "string");
Bot.runCommand("/send_broadcast");
