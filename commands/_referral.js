/*CMD
  command: /referral
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 👥 referanslar
  group: 
CMD*/

/*CMD
  command: /referral
  help:
  need_reply: false
  auto_retry_time:
  folder: Referral
  answer:
  keyboard:
  aliases: 👫 referral
CMD*/

var count = Bot.getProperty("referrals_" + user.telegramid, 0);
var bot_link = "https://t.me/" + bot.name + "?start=" + user.telegramid;

Bot.sendMessage(
  "👥 *Referans linkiniz:*\n" +
  bot_link +
  "\n\n📊 *Toplam referans sayısı:* " + count +
  "\n\n💬 Arkadaşlarınızı davet edin ve onların ilk yatırımı yaptığında kişi başı 5 USDT kazanın!",
  { parse_mode: "Markdown" }
);
