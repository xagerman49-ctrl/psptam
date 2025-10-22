/*CMD
  command: rejectDeposit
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

// rejectDeposit
try {
  var requestId = params;
  if (!requestId) { Bot.sendMessage("⚠️ Talep ID bulunamadı."); return; }

  var pending = Bot.getProperty("pending_deposit_" + requestId, "json");
  if (!pending) { Bot.sendMessage("⚠️ Bu talep bulunamadı veya zaten işleme alınmış."); return; }

  Bot.sendMessageToChatWithId(pending.user_id, "❌ Ödemeniz admin tarafından reddedildi. Yanlışlıkla ödeme yaptıysanız lütfen admin ile iletişime geçin.");

  var logs = Bot.getProperty("deposit_logs", "json");
  if (!Array.isArray(logs)) logs = [];
  logs.push({ id: requestId, user_id: pending.user_id, amount: pending.amount, wallet: pending.wallet, status: "rejected", date: new Date().toLocaleString() });
  Bot.setProperty("deposit_logs", logs, "json");

  Bot.setProperty("pending_deposit_" + requestId, null, "json");
  Bot.sendMessage("❌ Depozito #" + requestId + " reddedildi.");

} catch (e) {
  var ADM = [8486524548];
  for (var m=0;m<ADM.length;m++) Bot.sendMessageToChatWithId(ADM[m], "rejectDeposit hatasında hata:\n"+(e.stack||e));
  Bot.sendMessage("Ah. Bir hata oluştu 😢. Hata raporu gönderildi");
}
