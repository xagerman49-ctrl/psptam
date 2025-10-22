/*CMD
  command: /setadminwallet
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin Wallet

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 💼 admin cüzdan
  group: 
CMD*/

/*CMD
  command: /setadminwallet
  help: Admin cüzdan adresini ayarla (sadece admin)
  need_reply: false
  folder: Admin Wallet
  explanation: Sadece admin cüzdan adresini ayarlayabilir
CMD*/

let ADMIN_ID = 8486524548 // 🔒 Admin Telegram ID

if (user.telegramid != ADMIN_ID) {
  Bot.sendMessage("⛔ Bu komutu sadece admin çalıştırabilir.")
  return
}

let parts = message.split(" ")
if (parts.length < 2) {
  Bot.sendMessage(
    "💼 Lütfen yeni Admin Cüzdan adresini girin.\n\n📌 Örnek:\n<code>/setadminwallet 123abc456xyz</code>",
    { parse_mode: "HTML" }
  )
  return
}

let newWallet = parts[1].trim()
if (!newWallet || newWallet.length < 5) {
  Bot.sendMessage("⚠️ Lütfen geçerli bir cüzdan adresi girin.")
  return
}

Bot.setProperty("adminWallet", newWallet, "string")
Bot.sendMessage(
  "✅ Yeni Admin Cüzdan başarıyla kaydedildi:\n<code>" +
    newWallet +
    "</code>",
  { parse_mode: "HTML" }
)
