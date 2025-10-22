/*CMD
  command: /setwallet
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Set Wallet
  answer: *Lütfen (TRC20) Cüzdan Adresinizi Giriniz.*

  <<KEYBOARD

  KEYBOARD
  aliases: ⚙️ cüzdan
  group: 
CMD*/

User.setProperty("wallet", message, "string");
Bot.sendMessage("*✏️☑️ Cüzdan ayarlandı :* " + message);
