/*CMD
  command: /start
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/*CMD
  command: /start
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Main
  answer: 
  keyboard: 
  aliases: 
CMD*/

var admin_id = Bot.getProperty("admin_id")

// 🔗 Referans sistemi
var parts = message.split(" ")
var referrer_id = parseInt(parts[1])

if (referrer_id && referrer_id != user.telegramid) {
  var old_ref = Bot.getProperty("referrer_" + user.telegramid)
  var reverse_ref = Bot.getProperty("referrer_" + referrer_id)

  if (reverse_ref == user.telegramid) {
    Bot.sendMessage("⚠️ Karşılıklı referanslar izinli değildir.")
  } else if (!old_ref) {
    Bot.setProperty("referrer_" + user.telegramid, referrer_id, "integer")

    var refCount = Bot.getProperty("referrals_" + referrer_id, 0)
    Bot.setProperty("referrals_" + referrer_id, refCount + 1, "integer")

    Bot.sendMessageToChatWithId(
      referrer_id,
      "👤 Yeni bir referans katıldı: " + user.first_name + "!"
    )
  }
}

// 📋 Kullanıcı listesine ekle
var users = Bot.getProperty("UserList", [])
if (!Array.isArray(users)) users = []

var existing = users.find(u => u.telegramid == user.telegramid)
if (!existing) {
  var joinedDate = User.getProperty("joined_date")
  if (!joinedDate) {
    joinedDate = new Date().toISOString()
    User.setProperty("joined_date", joinedDate)
  }

  users.push({
    telegramid: user.telegramid,
    first_name: user.first_name,
    username: user.username,
    joined_date: joinedDate
  })
  Bot.setProperty("UserList", users, "json")
} else {
  if (!User.getProperty("joined_date")) {
    User.setProperty("joined_date", existing.joined_date)
  }
}

// 🧩 Klavye — admin için güncellenmiş
if (user.telegramid == admin_id) {
  Bot.sendKeyboard(
    "💹 Günlük Kazanç\n💰 Bakiye,💵 Yatır,🤑 Çek\n👥 Referanslar,📜 Geçmiş,🌐 Hakkında\n⚙️ Cüzdan,/setadminwallet,👁️ Görüntüle\n🧭 Panel,👤 Kullanıcı Listesi,💬 Destek\n📋 /userinfo,🔧 /set_referrals",
    "*👋 Hoş geldiniz, Admin!*"
  )
} else {
  Bot.sendKeyboard(
    "💹 Günlük Kazanç\n💰 Bakiye,💵 Yatır,🤑 Çek\n👥 Referanslar,📜 Geçmiş,🌐 Hakkında\n⚙️ Cüzdan,💬 Destek",
    "*👋 Hoş geldiniz!*"
  )
}
