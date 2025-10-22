/*CMD
  command: /userlist
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 👤 kullanıcı listesi
  group: 
CMD*/

/*CMD
  command: /userlist
  help: Tüm kullanıcıları gerçek referans sayıları ile göster (sadece admin)
  need_reply: false
  folder: Admin Panel
  aliases: 👥 userlist
CMD*/

var admin_id = 8486524548;

// ✅ Sadece admin erişebilir
if (user.telegramid != admin_id) {
  Bot.sendMessage("❌ Bu komutu sadece admin kullanabilir.");
  return;
}

var users = Bot.getProperty("UserList", []);
if (!Array.isArray(users) || users.length === 0) {
  Bot.sendMessage("🚫 Kullanıcı bulunamadı.");
  return;
}

// 📆 Katılım tarihinden bu yana gün sayısını hesaplayan fonksiyon
function daysSince(dateString) {
  if (!dateString) return 0;
  var joined = new Date(dateString);
  var now = new Date();
  return Math.floor((now - joined) / (1000 * 60 * 60 * 24));
}

// 📅 Tarih formatlama fonksiyonu
function formatDate(dateString) {
  if (!dateString) return "—";
  var d = new Date(dateString);
  var date = d.toISOString().split("T")[0];
  var time = d.toTimeString().split(" ")[0];
  return date + " " + time;
}

// 🧮 Kullanıcı bilgilerini toplama
var list = [];
for (var i = 0; i < users.length; i++) {
  var u = users[i];

  // 💰 Bakiyeyi al
  var balance = 0;
  try {
    balance = Libs.ResourcesLib.anotherUserRes("balance", u.telegramid).value().toFixed(2);
  } catch (e) {
    balance = "0.00";
  }

  // 👥 Kullanıcının gerçek referans sayısını al
  var refCount = Bot.getProperty("referrals_" + u.telegramid) || 0;

  var days = daysSince(u.joined_date);
  var formattedDate = formatDate(u.joined_date);

  list.push({
    first_name: u.first_name || "Unknown",
    telegramid: u.telegramid,
    balance: balance,
    joined_date: formattedDate,
    days: days,
    referrals: refCount
  });
}

// 🔢 Referans sayısına göre azalan sırala
list.sort(function(a, b) {
  return b.referrals - a.referrals;
});

// 📊 Her 30 kullanıcıda bir mesaj gönder
var pageSize = 30;
var msg = "🏆 *Kullanıcı Listesi (referans sayısına göre sıralandı):*\n\n";

for (var i = 0; i < list.length; i++) {
  var u = list[i];
  msg +=
    (i + 1) + ". 👤 *" + u.first_name + "*\n" +
    "🆔 `" + u.telegramid + "`\n" +
    "💰 Bakiye: " + u.balance + " USDT\n" +
    "📅 Katılım: " + u.joined_date + "\n" +
    "⏰ " + u.days + " gün önce\n" +
    "👥 Referanslar: " + u.referrals + "\n" +
    "───────────────────\n";

  if ((i + 1) % pageSize === 0 || i === list.length - 1) {
    Bot.sendMessage(msg, { parse_mode: "Markdown" });
    msg = "";
  }
}

Bot.sendMessage("📋 Toplam kullanıcı sayısı: *" + users.length + "*", { parse_mode: "Markdown" });
