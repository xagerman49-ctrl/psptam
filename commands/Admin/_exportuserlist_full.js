/*CMD
  command: /exportuserlist_full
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
  command: /exportuserlist_full
  help: TAM kullanıcı verilerini + geri yükleme scriptini dışa aktar (sadece admin)
  need_reply: false
  folder: Admin Panel
CMD*/

var admin_id = Bot.getProperty("admin_id");
if (user.telegramid != admin_id) {
  Bot.sendMessage("❌ Bu komutu sadece admin kullanabilir.");
  return;
}

var users = Bot.getProperty("UserList", []);
if (!Array.isArray(users) || users.length === 0) {
  Bot.sendMessage("🚫 Kullanıcı bulunamadı.");
  return;
}

// yardımcı: katılım tarihinden bu yana gün sayısı
function daysSince(dateString) {
  if (!dateString) return 0;
  var joined = new Date(dateString);
  var now = new Date();
  return Math.floor((now - joined) / (1000 * 60 * 60 * 24));
}

// yardımcı: referans sayısı (referrer_<id> özelliklerine göre)
function getReferralCount(user_id) {
  var count = 0;
  for (var i = 0; i < users.length; i++) {
    if (Bot.getProperty("referrer_" + users[i].telegramid) == user_id) {
      count++;
    }
  }
  return count;
}

// dışa aktarılacak nesneleri toplama
var exportArr = [];
for (var i = 0; i < users.length; i++) {
  var u = users[i];
  var bal = Libs.ResourcesLib.anotherUserRes("balance", u.telegramid).value();
  var ref = Bot.getProperty("referrer_" + u.telegramid) || null;

  exportArr.push({
    telegramid: u.telegramid,
    username: u.username || "",
    first_name: u.first_name || "",
    joined_date: u.joined_date || "",
    balance: Number(Number(bal).toFixed(2)), // 2 ondalık sayıyla
    referrer: ref,                            // bu kullanıcıyı kimin davet ettiği (telegramid) veya null
    referrals: getReferralCount(u.telegramid),// hesaplanmış referans sayısı (bilgi için)
    days: daysSince(u.joined_date)            // katılım tarihinden bu yana gün sayısı (bilgi için)
  });
}

// kullanıcıların JSON'u
var usersJSON = JSON.stringify(exportArr, null, 2);

// Geri yükleme scripti oluştur (admin bunu YENİ botta komut olarak yapacak ve çalıştıracak)
var restoreScript = "/*\n Yeni botta aşağıdaki tüm bloğu bir komut içine yapıştırın (örn. /restore_users)\n Bu komutu ADMIN olarak bir kez çalıştırın: UserList, referrer_ özellikleri ve bakiyeleri geri yükler.\n ÖNEMLİ: temiz/yeni botta çalıştırın (veya bakiyeler sıfır olduğundan emin olun) aksi takdirde miktarlar çoğalır.\n*/\n\n";
restoreScript += "var users = " + usersJSON + ";\n\n";
restoreScript += "Bot.setProperty('UserList', users, 'json');\n";
restoreScript += "for (var i = 0; i < users.length; i++) {\n";
restoreScript += "  var u = users[i];\n";
restoreScript += "  if (u.referrer) Bot.setProperty('referrer_' + u.telegramid, u.referrer);\n";
restoreScript += "  var res = Libs.ResourcesLib.anotherUserRes('balance', u.telegramid);\n";
restoreScript += "  if (u.balance) res.add(u.balance); // bakiye ekler (temiz botlarda güvenli)\n";
restoreScript += "}\n";
restoreScript += "Bot.sendMessage('✅ Geri yükleme tamamlandı. Geri yüklenen kullanıcı sayısı: ' + users.length);\n";

// admin'e gönder (kod bloğu olarak)
Bot.sendMessage("🧾 *DIŞA AKTARIM HAZIR*\n\nAşağıdaki scripti talimatlara göre yeni botta yapıştırın:\n\n<code>" + restoreScript + "</code>", { parse_mode: "HTML" });
