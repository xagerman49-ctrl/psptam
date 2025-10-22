/*CMD
  command: approveWithdraw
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

try {
  var text = params || command || message;

  if (!text) {
    Bot.sendMessage("⚠️ Komut bilgisi bulunamadı.");
    return;
  }

  // "approveWithdraw 12345" formatını ve inline objeleri destekler
  var parts = (text + "").trim().split(" ");
  var request_id = parts.length > 1 ? parts[1] : parts[0].replace("approveWithdraw", "").trim();

  if (!request_id) {
    Bot.sendMessage("⚠️ Talep ID'si bulunamadı.");
    return;
  }

  var data = Bot.getProperty("withdraw_" + request_id);
  if (!data) {
    Bot.sendMessage("❌ Bu çekim talebi bulunamadı.");
    return;
  }

  var userRes = Libs.ResourcesLib.anotherUserRes("balance", data.user_id);
  var userBalance = userRes.value();

  if (userBalance < data.amount) {
    Bot.sendMessage("⚠️ Kullanıcının bakiyesi yetersiz.");
    return;
  }

  // bakiyeden düş
  userRes.add(-data.amount);

  // kullanıcıyı bilgilendir
  Bot.sendMessageToChatWithId(
    data.user_id,
    "✅ Çekim onaylandı!\n\n" +
    "💰 Tutar: " + data.amount + " " + (bot.currency || "USDT") + "\n" +
    "🔗 Cüzdan: `" + data.wallet + "`\n\n" +
    "💸 Fonlar 72 saat içinde gönderilecektir."
  );

  // admini bilgilendir
  Bot.sendMessage("✅ Çekim #" + request_id + " başarıyla onaylandı.");

  // talep verilerini sil
  Bot.setProperty("withdraw_" + request_id, null, "json");

} catch (e) {
  var admin_id = Bot.getProperty("admin_id");
  for (var i = 0; i < ADMINS.length; i++) {
    Bot.sendMessageToChatWithId(
      ADMINS[i],
      "approveWithdraw işleminde hata oluştu:\n" + (e && e.stack ? e.stack : String(e))
    );
  }
  Bot.sendMessage("Hata oluştu 😢. Hata raporu gönderildi");
}
// 🔹 Kullanıcının geçmişindeki durumu güncelle
var history = User.getProperty("withdraw_history") || [];
for (var i = 0; i < history.length; i++) {
  if (history[i].id == request_id) {
    history[i].status = "✅ Onaylandı";
    break;
  }
}
User.setProperty("withdraw_history", history, "json");
