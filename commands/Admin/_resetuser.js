/*CMD
  command: /resetuser
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/*CMD
  command: /resetuser
  help: Reset a user's account (admin only)
  need_reply: false
  folder: Admin Panel
CMD*/

var admin_id = 8486524548;

if (user.telegramid != admin_id) {
  Bot.sendMessage("❌ Only admin can use this command.");
  return;
}

if (!params || isNaN(params)) {
  Bot.sendMessage("⚙️ Usage: `/resetuser 6039088340`", { parse_mode: "Markdown" });
  return;
}

var target_id = parseInt(params);

var resList = ["balance", "payouts", "earnings", "deposits"];
for (var i = 0; i < resList.length; i++) {
  var res = Libs.ResourcesLib.anotherUserRes(resList[i], target_id);
  res.set(0);
}

Bot.setProperty("referrer_" + target_id, null);
Bot.setProperty("referrals_" + target_id, null);
Bot.setProperty("lastDailyBonusTime_" + target_id, null);

Bot.sendMessage("✅ User `" + target_id + "` has been successfully reset.", { parse_mode: "Markdown" });
Bot.sendMessageToChatWithId(target_id, "⚠️ Your account has been reset by the admin.");
