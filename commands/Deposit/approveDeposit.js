/*CMD
  command: approveDeposit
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

// approveDeposit
try {
  var requestId = params;
  if (!requestId) { Bot.sendMessage("⚠️ Talep ID bulunamadı."); return; }

  var pending = Bot.getProperty("pending_deposit_" + requestId, "json");
  if (!pending) { Bot.sendMessage("⚠️ Bu talep bulunamadı veya zaten işlenmiş."); return; }

  var balanceKey = "balance_" + pending.user_id;
  var cur = parseFloat(Bot.getProperty(balanceKey)) || 0;
  var newBal = cur + parseFloat(pending.amount);
  Bot.setProperty(balanceKey, newBal, "float");

  // kullanıcıya bildirim
  Bot.sendMessageToChatWithId(pending.user_id,
    "✅ Ödemeniz onaylandı!\n" +
    "💰 Yatırılan miktar: " + pending.amount + " " + (bot.currency || "USDT") + "\n" +
    "📊 Yeni bakiye: " + newBal + " " + (bot.currency || "USDT")
  );

  // admin için onay mesajı (komutu çalıştıran)
  Bot.sendMessage("✅ Deposit #" + requestId + " onaylandı. Yeni bakiye: " + newBal);

  // log
  var logs = Bot.getProperty("deposit_logs", "json");
  if (!Array.isArray(logs)) logs = [];
  logs.push({ id: requestId, user_id: pending.user_id, amount: pending.amount, wallet: pending.wallet, status: "onaylandı", date: new Date().toLocaleString() });
  Bot.setProperty("deposit_logs", logs, "json");

  // bekleyen talebi sil
  Bot.setProperty("pending_deposit_" + requestId, null, "json");

} catch (e) {
  var ADM = [8486524548];
  for (var k=0;k<ADM.length;k++) Bot.sendMessageToChatWithId(ADM[k], "approveDeposit hatasında hata:\n"+(e.stack||e));
  Bot.sendMessage("Ah. Bir hata oluştu 😢. Hata raporu gönderildi.");
}
