/*CMD
  command: depositSelect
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
  command: depositSelect
  help: seçilen miktarı gösterir
  need_reply: false
  folder: Deposit
  type: callback_query
CMD*/

let amount = params;

if (amount == "200+") {
  // Kullanıcıdan manuel miktar iste
  Bot.sendMessage("💰 Lütfen yatırmak istediğiniz miktarı girin (minimum 200 USDT):");
  Bot.runCommand("customDepositAmount");
  return;
}

let wallet = Bot.getProperty("adminWallet");
if (!wallet) {
  Bot.sendMessage("⚠️ Admin Cüzdanı bulunamadı. Lütfen önce /setadminwallet ile ayarlayın.");
  return;
}

// 💾 Son depozito tarihini kaydet
User.setProperty("lastDepositDate", new Date().toISOString(), "string");

// Bilgi mesajı
Bot.sendMessage(
  "💰 Yatırmak istediğiniz miktar: *" + amount + " USDT*\n\n👇 Ödemeyi bu (TRC20) adrese gönderin:\n`" +
    wallet +
    "`\n\n✅ Ödemeyi yaptıktan sonra aşağıdaki butona basın ve 💬 Destek bölümüne ödemenizin ekran görüntüsünü gönderin",
  { parse_mode: "Markdown" }
);

// Inline buton (doğru format)
Bot.sendInlineKeyboard(
  [
    [{ title: "⚠️ Ödemeyi gönderdikten sonra bu tuşa bas", command: "depositPaid " + amount }]
  ],
  "👇 Ödemeyi tamamladıktan sonra onaylayın:"
);
