/*CMD
  command: /debug
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var bonus = AdminPanel.getFieldValue({
  panel_name: "AdminInfo",
  field_name: "bonus"
});

var cooldownTime = AdminPanel.getFieldValue({
  panel_name: "AdminInfo",
  field_name: "bonus_cooldown"
});

var currency = AdminPanel.getFieldValue({
  panel_name: "AdminInfo",
  field_name: "currency"
});

Bot.sendMessage(
  "DEBUG LOG\n" +
  "bonus = " + bonus + "\n" +
  "cooldownTime = " + cooldownTime + "\n" +
  "currency = " + currency
);
