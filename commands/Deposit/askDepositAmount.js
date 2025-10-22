/*CMD
  command: askDepositAmount
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Deposit

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/*CMD
  command: askDepositAmount
  help: Kullanıcıdan özel depozito miktarı iste
  need_reply: false
  type: callback_query
  folder: Deposit
CMD*/

Bot.sendMessage("💰 Lütfen yatırmak istediğiniz miktarı girin (minimum 200 USDT):");
Bot.runCommand("customDepositAmount");
