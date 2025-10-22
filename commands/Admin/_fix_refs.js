/*CMD
  command: /fix_refs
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
  command: /fix_refs
  help: Fix old mutual referral loops
  need_reply: false
  folder: Admin
  aliases:
CMD*/

var admin_id = 8486524548;
if (user.telegramid != admin_id) {
  Bot.sendMessage("❌ Only admin can run this command.");
  return;
}

var users = Bot.getProperty("UserList", []);
if (!Array.isArray(users) || users.length == 0) {
  Bot.sendMessage("No users found.");
  return;
}

var fixed = 0;

for (var i = 0; i < users.length; i++) {
  var uid = users[i].telegramid;
  var ref1 = Bot.getProperty("referrer_" + uid);

  if (ref1) {
    var reverse = Bot.getProperty("referrer_" + ref1);

    if (reverse == uid) {
      Bot.setProperty("referrer_" + ref1, null);
      fixed++;
    }
  }
}

Bot.sendMessage(`✅ Fixed ${fixed} mutual referral loops.`);
