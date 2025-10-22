/*CMD
  command: withdrawRequest
  help: 
  need_reply: true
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
  if (!message) {
    Bot.sendMessage("❌ Lütfen tutarı girin.");
    return;
  }

  var amount = parseFloat((message + "").trim());
  if (isNaN(amount) || amount <= 0) {
    Bot.sendMessage("❌ Geçerli bir tutar girin (örnek: 50).");
    return;
  }

  var minimum_withdraw = AdminPanel.getFieldValue({
    panel_name: "AdminInfo",
    field_name: "minimum_withdraw"
  });
  if (!minimum_withdraw) minimum_withdraw = 0;

  var bal = user.balance;
  if (typeof bal !== "number") bal = Libs.ResourcesLib.userRes("balance").value();

  if (amount < minimum_withdraw) {
    Bot.sendMessage("❌ Minimum çekim tutarı: " + minimum_withdraw + " " + (bot.currency || "USDT"));
    return;
  }

  if (bal < amount) {
    Bot.sendMessage("❌ Bakiyeniz yetersiz. Mevcut bakiye: " + bal + " " + (bot.currency || "USDT"));
    return;
  }

  // 🔹 SON DEPOZİT TARİHİ KONTROLÜ
  var lastDepositDate = User.getProperty("lastDepositDate");
  var now = new Date();
  var commission = 0;
  var allowed = true;

  if (lastDepositDate) {
    var diffDays = Math.floor((now - new Date(lastDepositDate)) / (1000 * 60 * 60 * 24));

    if (diffDays < 3) {
      Bot.sendMessage("⏳ Son depozitten bu yana sadece " + (3 - diffDays) + " gün geçti. Çekim yapabilmek için 3 tam gün geçmesi gerekiyor.");
      return;
    }

    if (diffDays < 30) {
      commission = amount * 0.15;
      Bot.sendMessage("⚠️ Son depozitten bu yana 30 gün geçmediği için %15 komisyon (" + commission.toFixed(2) + " " + (bot.currency || "USDT") + ") uygulanacaktır.");
    }
  }

  // 🔹 BAKİYE AZALT
  var res = Libs.ResourcesLib.userRes("balance");
  res.add(-(amount + commission));

  var ADMIN_IDS = [8486524548]; // admin ID'leri
  var request_id = Math.floor(Math.random() * 900000) + 100000;

  var data = {
    id: request_id,
    user_id: user.telegramid,
    username: user.username || "",
    first_name: user.first_name || "",
    amount: amount.toFixed(2),
    commission: commission.toFixed(2),
    wallet: user.wallet || "",
    created: now.toLocaleString()
  };

  Bot.setProperty("withdraw_" + request_id, data, "json");
  Bot.sendMessage("✅ Çekim talebiniz kaydedildi. Admin yakında onaylayacaktır.");

  // 🔹 GEÇMİŞE EKLE
  var history = User.getProperty("withdraw_history") || [];
  history.unshift({
    id: request_id,
    amount: data.amount,
    commission: data.commission,
    wallet: data.wallet,
    status: "🕓 Beklemede",
    date: data.created
  });

  // Eğer 10'dan fazla ise en eskisini sil
  if (history.length > 10) {
    history.pop();
  }

  User.setProperty("withdraw_history", history, "json");

  var text =
    "💼 *Yeni Çekim Talebi* (#" + request_id + ")\n\n" +
    "👤 Kullanıcı: " + data.first_name + (data.username ? " (@" + data.username + ")" : "") + "\n" +
    "🆔 Telegram ID: `" + data.user_id + "`\n" +
    "💰 Tutar: " + data.amount + " " + (bot.currency || "USDT") + "\n" +
    "💸 Komisyon: " + data.commission + " " + (bot.currency || "USDT") + "\n" +
    "🔗 Cüzdan: `" + data.wallet + "`\n\n" +
    "_Lütfen onaylayın veya reddedin._";

  var buttons = [
    [
      { title: "✅ Onayla", command: "approveWithdraw " + request_id },
      { title: "❌ Reddet", command: "rejectWithdraw " + request_id }
    ]
  ];

  for (var i = 0; i < ADMIN_IDS.length; i++) {
    Bot.sendInlineKeyboardToChatWithId(ADMIN_IDS[i], buttons, text);
  }

} catch (e) {
  var admin_id = Bot.getProperty("admin_id");
  for (var j = 0; j < ADM.length; j++) {
    Bot.sendMessageToChatWithId(ADM[j], "withdrawRequest işleminde hata:\n" + (e && e.stack ? e.stack : String(e)));
  }
  Bot.sendMessage("Hata oluştu 😢. Hata raporu gönderildi");
}
