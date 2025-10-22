/*CMD
  command: track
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

// 🧠 Referans takip kodu

function doTouchOwnLink() {
  Bot.sendMessage("*❌ Kendi referans linkinize tıklayamazsınız!*");
}

function doAlreadyAttracted() {
  Bot.sendMessage("*📢 Botu zaten başlattınız!*");
}

function onAttracted(refUser) {
  // Eğer yeni kullanıcı birinin referans linki ile geldiyse
  User.setProperty("referred_by", refUser.telegramid, "integer");

  // Referans sayısını artır
  let refs = refUser.refList || [];
  refs.push(user.telegramid);
  refUser.refList = refs;

  // refUser verisini kaydet
  Bot.setProperty("user_" + refUser.telegramid, refUser, "json");

  // Gerekirse bonus veya bildirim gönder
  Bot.sendMessageToChatWithId(
    refUser.telegramid,
    `👥 Yeni bir referans kazandınız: [${user.first_name}](tg://user?id=${user.telegramid})`,
    { parse_mode: "Markdown" }
  );
}

// Ana referans takip fonksiyonu
Libs.ReferralLib.track({
  onTouchOwnLink: doTouchOwnLink,
  onAttracted: onAttracted,
  onAlreadyAttracted: doAlreadyAttracted
});
