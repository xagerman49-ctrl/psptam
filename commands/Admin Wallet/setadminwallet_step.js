/*CMD
  command: setadminwallet_step
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin Wallet

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Bot.sendMessage("💼 Lütfen yeni Admin Cüzdan adresini gönderin (yalnızca adres, komut yok).");
Bot.setProperty("awaiting_admin_wallet", true, "bool");
