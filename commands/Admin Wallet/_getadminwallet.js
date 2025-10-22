/*CMD
  command: /getadminwallet
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin Wallet

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 👁️ görüntüle
  group: 
CMD*/

/*CMD
  command: /getadminwallet
  help: Mevcut admin cüzdanını göster (sadece admin)
  need_reply: false
  folder: Admin Wallet
  explanation: Sadece admin görebilir
CMD*/

let ADMIN_ID = 8486524548; // 🔒 Admin Telegram ID

if (user.telegramid != ADMIN_ID) {
  Bot.sendMessage("⛔ Bu komutu sadece admin çalıştırabilir.");
  return;
}

let wallet = Bot.getProperty("adminWallet");
if (!wallet) {
  Bot.sendMessage("⚠️ Henüz Admin Cüzdanı ayarlanmadı.");
  return;
}

Bot.sendMessage("💼 Mevcut Admin Cüzdanı:\n<code>" + wallet + "</code>", {
  parse_mode: "HTML",
});
