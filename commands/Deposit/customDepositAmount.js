/*CMD
  command: customDepositAmount
  help: 
  need_reply: true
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
  command: customDepositAmount
  help: Kullanıcının özel depozito girişini işler
  need_reply: true
  answer: ""
  folder: Deposit
CMD*/

var raw = message.trim().replace(/[^0-9.]/g, "");
var amount = parseFloat(raw);

if (!amount || isNaN(amount) || amount < 200) {
  Bot.sendMessage("⚠️ Lütfen geçerli bir miktar girin (minimum 200 USDT).");
  Bot.runCommand("customDepositAmount");
  return;
}

Bot.runCommand("depositSelect " + amount);
