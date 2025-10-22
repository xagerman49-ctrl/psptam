/*CMD
  command: /deposit
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Deposit

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 💵 yatır
  group: 
CMD*/

/*CMD
  command: /deposit
  help: Para yatırma menüsü
  need_reply: false
  folder: Deposit
CMD*/

var wallet = Bot.getProperty("adminWallet");

if (!wallet) {
  Bot.sendMessage("⚠️ Admin Cüzdanı henüz ayarlanmadı. Lütfen adminden /setadminwallet komutuyla cüzdanı ayarlamasını isteyin.")
  return
}

let buttons = [
  [{ title: "💸 30", command: "depositSelect 30" }],
  [{ title: "💰 50", command: "depositSelect 50" }],
  [{ title: "💵 100", command: "depositSelect 100" }],
  [{ title: "💎 200", command: "depositSelect 200" }],
  [{ title: "💳 200+", command: "askDepositAmount" }]
]

Bot.sendInlineKeyboard(buttons, "💳 Yatırmak istediğiniz miktarı seçin:")
