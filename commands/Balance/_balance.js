/*CMD
  command: /balance
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Balance

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 💰 bakiye
  group: 
CMD*/

/*CMD
  command: /balance
  help: Kullanıcının bakiye ve cüzdan bilgilerini gösterir
  need_reply: false
  folder: Wallet
CMD*/

var balance = Libs.ResourcesLib.userRes("balance");
var wallet = User.getProperty("wallet") || "⚠️ Henüz ayarlanmadı";

var currency = AdminPanel.getFieldValue({
  panel_name: "AdminInfo",
  field_name: "currency"
});
if (!currency) currency = "USDT";

var text =
"💼 <b>Bakiye Bilgisi</b>\n\n" +
"👤 <b>Kullanıcı:</b> " + user.first_name + (user.username ? " (@" + user.username + ")" : "") + "\n" +
"🆔 <b>ID:</b> <code>" + user.telegramid + "</code>\n\n" +
"💰 <b>Mevcut bakiye:</b> " + balance.value().toFixed(2) + " " + currency + "\n\n" +
"💳 <b>Cüzdan adresi:</b> <code>" + wallet + "</code>";

Bot.sendMessage(text, { parse_mode: "HTML" });
