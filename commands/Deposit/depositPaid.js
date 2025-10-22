/*CMD
  command: depositPaid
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
  command: depositPaid
  help: Ödeme onayı
  need_reply: false
  folder: Deposit
  type: callback_query
CMD*/

let amount = params
let admin = 8486524548

Bot.sendMessage("✅ Teşekkürler! Ödemeniz onaylandı ve kısa süre içinde incelenecektir.")

Api.sendMessage({
  chat_id: admin,
  text:
    "💸 Yeni bir ödeme onaylandı!\n\n" +
    "👤 Kullanıcı: @" + (user.username || "—") +
    "\n🆔 ID: <code>" + user.telegramid + "</code>" +
    "\n💰 Miktar: " + amount + " USDT",
  parse_mode: "HTML"
})

// 🔹 REFERANS BONUS SİSTEMİ
try {
  var referrer = Bot.getProperty("referrer_" + user.telegramid)
  var hasDepositedBefore = User.getProperty("hasDepositedBefore")

  if (referrer && !hasDepositedBefore) {
    var refBonus = AdminPanel.getFieldValue({
      panel_name: "AdminInfo",
      field_name: "first_deposit_bonus"
    })

    if (!refBonus || isNaN(refBonus)) refBonus = 5

    var refRes = Libs.ResourcesLib.anotherUserRes("balance", referrer)
    refRes.add(refBonus)

    User.setProperty("hasDepositedBefore", true, "boolean")

    Bot.sendMessageToChatWithId(
      referrer,
      `🎉 Referansınız ilk depozitosunu yaptı!\n💵 +${refBonus} ${
        bot.currency || "USDT"
      } bonus kazandınız.`
    )

    var ADMINS = [8486524548]
    for (var i = 0; i < ADMINS.length; i++) {
      Bot.sendMessageToChatWithId(
        ADMINS[i],
        `📢 Referans bonusu ödendi:\n👤 Referrer ID: ${referrer}\n💰 Bonus: ${refBonus} ${
          bot.currency || "USDT"
        }`
      )
    }
  }
} catch (err) {
  Bot.sendMessage("⚠️ Referans bonus sisteminde bir hata oluştu.")
}
