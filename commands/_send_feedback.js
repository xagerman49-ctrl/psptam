/*CMD
  command: /send_feedback
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (request.command === "/send_feedback") {
  var feedbackMessage = request.message; // istifadəçinin yazdığı mətn
  var username = user.username || user.first_name;

  var message = "📩 Feedback from @" + username + " (ID: " + user.id + "):\n\n" + feedbackMessage;

  // Admin-ə göndər
  Bot.sendMessageToChatWithId(ADMIN_ID, message);

  // İstifadəçiyə təsdiq
  Bot.sendMessage("✅ Your feedback was sent to admin. Thank you!");
}
