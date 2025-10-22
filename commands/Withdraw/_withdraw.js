/*CMD
  command: /withdraw
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Withdraw

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 🤑 çek
  group: 
CMD*/

// /withdraw
try {
  var minimum_withdraw = AdminPanel.getFieldValue({
    panel_name: "AdminInfo",
    field_name: "minimum_withdraw"
  });

  if (!user || !user.wallet) {
    Bot.sendMessage(
      "❌ Cüzdan adresiniz ayarlı değil. `/setwallet` ile ekleyin."
    );
    return;
  }

  if (!minimum_withdraw) {
    Bot.sendMessage(
      "⚠️ Admin tarafından minimum çekim miktarı ayarlanmadı."
    );
    return;
  }

  var userBalance =
    typeof user.balance === "number"
      ? user.balance
      : Bot.getProperty("balance_" + (user.telegramid || user.id), 0);
  if (userBalance === undefined) userBalance = 0;

  if (userBalance < minimum_withdraw) {
    Bot.sendMessage(
      "❌ Bakiyeniz minimum çekim için yeterli değil. Minimum: " +
        minimum_withdraw +
        " " +
        (bot.currency || "USDT")
    );
    return;
  }

  Bot.sendMessage("📤 Çekmek istediğiniz miktarı girin:");
  Bot.runCommand("withdrawRequest");
} catch (e) {
  // Hata oluşursa admin’e bildir
  var ADMINS = [Bot.getProperty("admin_id")]; // admin ID’leri buraya ekleyin
  for (var i = 0; i < ADMINS.length; i++) {
    Bot.sendMessageToChatWithId(
      ADMINS[i],
      "/withdraw komutunda hata:\n" + (e && e.stack ? e.stack : String(e))
    );
  }
  Bot.sendMessage("Hata oluştu 😢. Hata raporu gönderildi.");
}
