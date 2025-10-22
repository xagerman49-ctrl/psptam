/*CMD
  command: /reset_all_refs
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
  command: /reset_all_refs
  help: Reset all referral links for all users
  need_reply: false
  folder: Admin
CMD*/

var admin_id = 8486524548;
if (user.telegramid != admin_id) {
  Bot.sendMessage("❌ Only admin can run this command.");
  return;
}

var users = Bot.getProperty("UserList", []);
if (!Array.isArray(users) || users.length == 0) {
  Bot.sendMessage("🚫 No users found.");
  return;
}

var cleared = 0;

for (var i = 0; i < users.length; i++) {
  var uid = users[i].telegramid;

  Bot.setProperty("referrer_" + uid, null);
  Bot.setProperty("referrals_" + uid, 0, "integer");

  cleared++;
}

Bot.sendMessage(`✅ Successfully reset all referral data for ${cleared} users.`);
