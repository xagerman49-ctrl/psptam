/*CMD
  command: deposit_amount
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

// deposit_amount
try {
  var amount = parseFloat(params);
  if (!amount || isNaN(amount) || amount <= 0) {
    Bot.sendMessage("⚠️ Geçersiz miktar seçildi.");
    return;
  }

  var wallet = Bot.getProperty("admin_wallet");
  if (!wallet) {
    Bot.sendMessage("⚠️ Admin cüzdan adresi ayarlanmamış. Lütfen admin ile iletişime geçin.");
    return;
  }

  // benzersiz talep ID'si
  var requestId = Math.floor(Math.random()*900000)+100000;

  var pending = {
    id: requestId,
    user_id: user.telegramid,
    username: user.username || "",
    first_name: user.first_name || "",
    amount: amount,
    wallet: wallet,
    created: new Date().toLocaleString()
  };

  Bot.setProperty("pending_deposit_" + requestId, pending, "json");

  var text = "📥 *Depozito Detayları*\n\n" +
    "💰 Miktar: *" + amount + " " + (bot.currency || "USDT") + "*\n" +
    "🔗 Ödeme Adresi:\n`" + wallet + "`\n\n" +
    "Ödemeyi yaptıktan sonra lütfen aşağıdaki butona basın.";

  var buttons = [
    [
      { title: "✅ Ödemeyi Onayla", command: "confirm_deposit " + requestId },
      { title: "❌ İptal", command: "cancel_deposit " + requestId }
    ]
  ];

  Bot.sendInlineKeyboard(buttons, text);

} catch (e) {
  var ADM = [8486524548];
  for (var i=0;i<ADM.length;i++) Bot.sendMessageToChatWithId(ADM[i], "deposit_amount hatasında hata:\n"+(e.stack||e));
  Bot.sendMessage("Ah. Bir hata oluştu 😢. Hata raporu gönderildi.");
}
