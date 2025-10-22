/*CMD
  command: withdraw_logs
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Withdraw

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/* 🔹 Çekim Kayıtları — yalnızca adminler için */

try {
  // admin ID'leri
var admin_id = Bot.getProperty("admin_id"); // <-- admin Telegram ID'lerini buraya ekleyin

  if (ADMIN_IDS.indexOf(user.telegramid) === -1) {
    Bot.sendMessage("🚫 Bu işlemi gerçekleştirme yetkiniz yok.");
    return;
  }

  var logs = Bot.getProperty("withdraw_logs");
  if (!logs || !Array.isArray(logs) || logs.length === 0) {
    Bot.sendMessage("📭 Henüz çekim işlemi bulunmamaktadır.");
    return;
  }

  // son işlemleri göster (örn. son 20)
  var recent = logs.slice(-20).reverse();

  var text = "📜 *Çekim İşlemleri (Son " + recent.length + ")*\n\n";
  for (var i = 0; i < recent.length; i++) {
    var l = recent[i];
    text +=
      "🆔 ID: " + l.id + "\n" +
      "👤 Kullanıcı ID: `" + l.user_id + "`\n" +
      "💰 Tutar: " + l.amount + " USDT\n" +
      "🔗 Cüzdan: `" + l.wallet + "`\n" +
      "📅 Tarih: " + l.date + "\n" +
      (l.status === "approved" ? "✅ *Onaylandı*" : "❌ *Reddedildi*") +
      "\n---------------------------\n";
  }

  Bot.sendMessage(text, { parse_mode: "Markdown" });
} catch (e) {
  var ADM = [8486524548];
  for (var j in ADM) {
    Bot.sendMessageToChatWithId(ADM[j], "❗ withdraw_logs hatası:\n" + e);
  }
  Bot.sendMessage("Bir hata oluştu 😢");
}
