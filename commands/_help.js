/*CMD
  command: /help
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: help
  group: 
CMD*/

if (request.command === "/help") {
  Bot.sendMessage("🤖 Hoş geldiniz! İşte bazı yardım bilgileri.\nAşağıdaki butonu kullanarak admin'e geri bildirim de gönderebilirsiniz.");

  // Inline buton ekle
  Bot.sendInlineKeyboard(
    [[{ title: "Geri Bildirim Gönder", command: "/feedback" }]],
    "📣 Geri bildiriminizi admin'e göndermek için butona basın."
  );
}
