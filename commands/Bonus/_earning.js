/*CMD
  command: /earning
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Bonus

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 💹 günlük kazanç
  group: 
CMD*/

/*CMD
  command: /earning
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
CMD*/

// 💹 Başlangıç bildirimi
Bot.sendMessage("💹 Günlük kazanç hesaplanıyor... ⏳");
Api.sendChatAction({ chat_id: chat.chatid, action: "typing" });

// 🔹 Admin panelden gelen veriler
var percent = AdminPanel.getFieldValue({
  panel_name: "AdminInfo",
  field_name: "bonus"
});
var currency = AdminPanel.getFieldValue({
  panel_name: "AdminInfo",
  field_name: "currency"
});
var cooldownHours = AdminPanel.getFieldValue({
  panel_name: "AdminInfo",
  field_name: "bonus_cooldown"
});

if (!percent || isNaN(percent)) percent = 10;
if (!cooldownHours || isNaN(cooldownHours)) cooldownHours = 24; // varsayılan 24 saat

var balance = Libs.ResourcesLib.userRes("balance");
var lastTime = User.getProperty("lastDailyBonusTime") || 0;
var now = Date.now();
var cooldownMs = cooldownHours * 60 * 60 * 1000;

// 🔹 Cooldown kontrolü
if (now - lastTime < cooldownMs) {
  var remaining = cooldownMs - (now - lastTime);
  var hours = Math.floor(remaining / (1000 * 60 * 60));
  var mins = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
  Bot.sendMessage("⏳ Lütfen " + hours + " saat ve " + mins + " dakika bekleyin.");
  return;
}

// 🔹 Kullanıcının referans sayısını al (Referral koduyla uyumlu)
var referralCount = Bot.getProperty("referrals_" + user.telegramid, 0);
if (isNaN(referralCount)) referralCount = 0;

// 🔹 Aktif referans sayısını referans sayısı olarak kabul et
var activeRefs = referralCount;

// 🔹 Referans sayısına göre faiz oranı belirle
if (activeRefs >= 10) {
  percent = 3; // 10+ aktif referans
} else if (activeRefs >= 5) {
  percent = 2.5; // 5–9 aktif referans
} else {
  percent = 2; // 0–4 aktif referans
}

// 🔹 Minimum bakiye kontrolü
if (balance.value() < 30) {
  Bot.sendMessage("⚠️ Günlük kazanç talep etmek için bakiyeniz en az 30 " + currency + " olmalıdır.");
  return;
}

// 🔹 Günlük kazanç hesapla
var bonusAmount = balance.value() * (percent / 100);
if (bonusAmount <= 0) bonusAmount = 0.1;
balance.add(bonusAmount);
User.setProperty("lastDailyBonusTime", now, "integer");

// 🎯 Level 1 referral kazancı
var ref1_id = Bot.getProperty("referrer_" + user.telegramid);
if (ref1_id) {
  var ref1Bonus = bonusAmount * 0.05;
  var ref1Res = Libs.ResourcesLib.anotherUserRes("balance", ref1_id);
  ref1Res.add(ref1Bonus);

  Bot.sendMessageToChatWithId(
    ref1_id,
    `🔄 Level 1 referansınız (${user.first_name}) günlük kazanç elde etti!\n💵 +${ref1Bonus.toFixed(2)} ${currency} kazandınız.`
  );

  // 🎯 Level 2 referral kazancı
  var ref2_id = Bot.getProperty("referrer_" + ref1_id);
  if (ref2_id) {
    var ref2Bonus = bonusAmount * 0.02;
    var ref2Res = Libs.ResourcesLib.anotherUserRes("balance", ref2_id);
    ref2Res.add(ref2Bonus);

    Bot.sendMessageToChatWithId(
      ref2_id,
      `🔄 Level 2 referansınız (${user.first_name}) günlük kazanç elde etti!\n💵 +${ref2Bonus.toFixed(2)} ${currency} kazandınız.`
    );
  }
}

// 🔹 Sonuç mesajı
Bot.sendMessage(
  `✅ *Günlük kazanç başarıyla eklendi!*\n\n` +
  `👥 *Toplam referanslar:* ${activeRefs}\n` +
  `📈 *Oran:* ${percent}%\n` +
  `💰 *Kazancınız:* +${bonusAmount.toFixed(2)} ${currency}\n` +
  `💵 *Yeni bakiye:* ${balance.value().toFixed(2)} ${currency}\n\n` +
  `⏰ Tekrar talep edebilmek için ${cooldownHours} saat bekleyin.`,
  { parse_mode: "Markdown" }
);
