/*CMD
  command: /myid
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
  command: /myid
  help: Telegram ID'nizi göster
  need_reply: false
CMD*/

Bot.sendMessage("🆔 Telegram ID'niz: `" + user.telegramid + "`", { parse_mode: "Markdown" });
