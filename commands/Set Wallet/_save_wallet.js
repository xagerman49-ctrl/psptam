/*CMD
  command: /save_wallet
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Set Wallet

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// Komut: /save_wallet
if (request.command === "/save_wallet") {
  var addr = request.message && request.message.trim();
  if (!addr || addr.length < 5) {
    Bot.sendMessage("⚠️ Cüzdan adresi geçersiz görünüyor. Lütfen doğru bir adres ile tekrar deneyin.");
    return;
  }

  // Kullanıcı özelliğine kaydet
  User.setProperty("walletAddress", addr, "string");
  Bot.sendMessage("✅ Cüzdan adresiniz başarıyla kaydedildi: \n" + addr);
}
