/*CMD
  command: rejectWithdraw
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

// rejectWithdraw
try {
  var request_id = params;
  if (!request_id) {
    Bot.sendMessage("⚠️ Talep ID'si bulunamadı.");
    return;
  }

  var data = Bot.getProperty("withdraw_" + request_id);
  if (!data) {
    Bot.sendMessage("⚠️ Bu talep zaten işlenmiş veya mevcut değil.");
    return;
  }

  // kullanıcıyı bilgilendir
  Bot.sendMessageToChatWithId(
    data.user_id,
    "❌ *Çekim talebiniz admin tarafından reddedildi.*\n\n" +
    "💰 Tutar: " + data.amount + " " + (bot.currency || "USDT")
  );

  Bot.sendMessage("❌ Çekim #" + request_id + " reddedildi.");

  // log
  var logs = Bot.getProperty("withdraw_logs");
  if (!Array.isArray(logs)) logs = [];
  logs.push({
    id: data.id,
    user: data.user_id,
    amount: data.amount,
    wallet: data.wallet,
    status: "reddedildi",
    date: new Date().toLocaleString()
  });
  Bot.setProperty("withdraw_logs", logs, "json");

  // talebi sil
  Bot.setProperty("withdraw_" + request_id, null, "json");

} catch (e) {
  var admin_id = Bot.getProperty("admin_id");
  for (var m = 0; m < ADM.length; m++) {
    Bot.sendMessageToChatWithId(
      ADM[m],
      "rejectWithdraw işleminde hata (id " + params + "):\n" +
      (e && e.stack ? e.stack : String(e))
    );
  }
  Bot.sendMessage("Hata oluştu 😢. Hata raporu gönderildi");
}

var history = User.getProperty("withdraw_history") || [];
for (var i = 0; i < history.length; i++) {
  if (history[i].id == request_id) {
    history[i].status = "❌ Reddedildi";
    break;
  }
}
User.setProperty("withdraw_history", history, "json");
