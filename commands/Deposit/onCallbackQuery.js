/*CMD
  command: onCallbackQuery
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
  command: onCallbackQuery
  help: Tüm callback sorgularını işler
  need_reply: false
CMD*/

var data = data.message;
var query = message;
var parts = query.split(" ");
var action = parts[0];
var userId = user.telegramid;
var admin_id = Bot.getProperty("admin_id");

if (action == "confirmPayment") {
  var amount = parts[1];
  Api.sendMessage({
    chat_id: admin_id,
    text: "💸 Yeni bir ödeme onaylandı!\n\n👤 Kullanıcı ID: " + userId + "\n💰 Miktar: " + amount + " USDT"
  });

  Bot.sendMessage("✅ Teşekkürler! Ödemeniz onaylandı ve kısa süre içinde incelenecektir.");
}
