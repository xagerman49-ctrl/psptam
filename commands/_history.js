/*CMD
  command: /history
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 📜 geçmiş
  group: 
CMD*/

/*CMD
  command: /history
  help: Son 10 çekim geçmişi kaydını gösterir
  need_reply: false
  auto_retry_time: 
  folder: Withdraw
  answer: 
  keyboard: 
  aliases: 📜 history
CMD*/

var history = User.getProperty("withdraw_history");

if (!history || history.length === 0) {
  Bot.sendMessage("ℹ️ Henüz herhangi bir çekim yapmadınız.");
  return;
}

var text = "📜 *Son çekim geçmişiniz:*\n\n";

for (var i = 0; i < history.length; i++) {
  var h = history[i];
  text +=
    "🆔 #" + h.id +
    "\n💰 Tutar: " + h.amount + " " + (bot.currency || "USDT") +
    "\n💸 Komisyon: " + h.commission + " " + (bot.currency || "USDT") +
    "\n💼 Cüzdan: `" + h.wallet + "`" +
    "\n📅 Tarih: " + h.date +
    "\n📊 Durum: " + h.status +
    "\n\n";
}

Bot.sendMessage(text, { parse_mode: "Markdown" });
