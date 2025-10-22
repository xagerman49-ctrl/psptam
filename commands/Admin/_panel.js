/*CMD
  command: /panel
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 🧭 panel
  group: 
CMD*/

var keyboard = [
  [
    { title: "⚠️ Ban", command: "/ban" },
    { title: "⚠️ Ban Kaldır", command: "/unban" }
  ],
  [{ title: "Fon Ekle/Kaldır", command: "/send-funds" }]
]

Bot.sendInlineKeyboard(
  keyboard,
  "*Hoş geldiniz. Admin!\n/Setup komutunu kullanarak Minimum Çekim, Referans Komisyonu, Günlük Bonus Miktarı, Para Birimi Adı gibi diğer değerleri düzenleyebilirsiniz.*"
)
