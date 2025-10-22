/*CMD
  command: /confirmDeposit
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
  command: /confirm_deposit
  help: Seçilen depozito miktarını onayla
  need_reply: false
  folder: Deposit
CMD*/

let parts = params.split(" ");
let amount = parts[0];
let wallet = Bot.getProperty("adminWallet");
let admin = 8486524548; // ADMIN ID (senin belirttiğin gibi)

Bot.sendMessage("💰 Yatırmak istediğiniz miktar: " + amount + " USDT\n\n👇 Ödemeyi bu adrese gönderin:\n<code>" + wallet + "</code>\n\n✅ Ödemeyi yaptıktan sonra onay düğmesine basın.", {
  parse_mode: "HTML",
  reply_markup: { inline_keyboard: [[{ text: "✅ Ödemeyi Onayla", callback_data: "confirmPayment " + amount }]] }
});
