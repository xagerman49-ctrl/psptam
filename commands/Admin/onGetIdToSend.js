/*CMD
  command: onGetIdToSend
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Admin

  <<ANSWER
*Enter the amount to add?*

_Tip: You can add minus sign before the number to deduct the amount from user's balance_
  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let amount = parseFloat(message);
let tgid = options.tgid;
let res = Libs.ResourcesLib.anotherUserRes("balance", tgid);

if (!isNumeric(message)) {
  Bot.sendMessage("*📛 Geçersiz değer. Sadece sayısal değer girin. Tekrar deneyin*", {
    is_reply: true
  });
  return;
}

res.add(amount);

Bot.sendMessage(
  "*Miktar " +
    amount +
    " kullanıcının ID'si: * " +
    tgid +
    " * bakiyesine eklendi*"
);

Bot.sendMessageToChatWithId(
  tgid,
  "* " + amount + " USDT aldınız *"
);
