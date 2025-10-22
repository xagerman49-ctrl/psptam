/*CMD
  command: /restore_balance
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
  command: /restore_balances
  help: Restore balances from UserList property (sets exact balance). Run AFTER restore_data.
  need_reply: false
  folder: Admin Panel
CMD*/

var admin_id = Bot.getProperty("admin_id");
if (user.telegramid != admin_id) {
  Bot.sendMessage("❌ Only admin can run this.");
  return;
}

var users = Bot.getProperty("UserList", []);
if (!Array.isArray(users) || users.length === 0) {
  Bot.sendMessage("⚠️ UserList not found. Run /restore_data first.");
  return;
}

var count = 0;
for (var i = 0; i < users.length; i++) {
  var u = users[i];
  var uid = u.telegramid;
  var bal = Number(u.balance || 0);
  try {
    var res = Libs.ResourcesLib.anotherUserRes("balance", uid);
    res.set(bal); // sets exact balance
    count++;
  } catch (e) {
    // ignore errors for missing resource
  }
}

Bot.sendMessage("💰 Balances restored for " + count + " users.");
