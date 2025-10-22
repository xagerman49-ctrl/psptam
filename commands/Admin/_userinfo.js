/*CMD
  command: /userinfo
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
  command: /userinfo
  help: Kullanıcı ID’si girilerek bilgi görüntüleme (sadece admin)
  need_reply: false
  folder: Admin Panel
  aliases: 🔍 userinfo
CMD*/

var admin_id = 8486524548;

// ✅ Sadece admin erişebilir
if (user.telegramid != admin_id) {
  Bot.sendMessage("❌ Bu komutu sadece admin kullanabilir.");
  return;
}

// 🔎 Komuttan sonra yazılan ID'yi al
var parts = message.split(" ");
if (parts.length < 2) {
  Bot.sendMessage("🆔 Kullanıcı ID’sini şu şekilde girin:\n`/userinfo 123456789`", {
    parse_mode: "Markdown"
  });
  return;
}

var userId = parts[1].trim();
var users = Bot.getProperty("UserList", []);

if (!Array.isArray(users) || users.length === 0) {
  Bot.sendMessage("🚫 Kayıtlı kullanıcı bulunamadı.");
  return;
}

var target = users.find(u => String(u.telegramid) === userId);

if (!target) {
  Bot.sendMessage("🚫 Bu ID’ye sahip kullanıcı bulunamadı.");
  return;
}

// 📆 Tarih formatlama
function formatDate(dateString) {
  if (!dateString) return "—";
  var d = new Date(dateString);
  var date = d.toISOString().split("T")[0];
  var time = d.toTimeString().split(" ")[0];
  return date + " " + time;
}

// 💰 Bakiye
var balance = 0;
try {
  balance = Libs.ResourcesLib.anotherUserRes("balance", target.telegramid).value().toFixed(2);
} catch (e) {
  balance = "0.00";
}

// 👥 Referans sayısı
var refCount = Bot.getProperty("referrals_" + target.telegramid) || 0;

// ⏳ Kaç gün olmuş
function daysSince(dateString) {
  if (!dateString) return 0;
  var joined = new Date(dateString);
  var now = new Date();
  return Math.floor((now - joined) / (1000 * 60 * 60 * 24));
}

var days = daysSince(target.joined_date);
var formattedDate = formatDate(target.joined_date);

Bot.sendMessage(
  "📄 *Kullanıcı Bilgileri*\n\n" +
  "👤 Ad: *" + (target.first_name || "Bilinmiyor") + "*\n" +
  "🆔 ID: `" + target.telegramid + "`\n" +
  "💰 Bakiye: *" + balance + " USDT*\n" +
  "📅 Katılım Tarihi: " + formattedDate + "\n" +
  "⏰ " + days + " gün önce katıldı\n" +
  "👥 Referans Sayısı: *" + refCount + "*",
  { parse_mode: "Markdown" }
);
