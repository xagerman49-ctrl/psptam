/*CMD
  command: @
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// Ortak fonksiyonlar
function isNumeric(n) {
  return !isNaN(parseFloat(n)) && isFinite(n)
}

// @ komutunda
// bot ve kullanıcıya daha önemli verileri geçir
function readUserData() {
  if (!user) {
    return
  }

  bot.currency = AdminPanel.getFieldValue({
    panel_name: "AdminInfo", // panel adı
    field_name: "currency" // alan adı 
  })

  user.link = Libs.commonLib.getLinkFor(user);
  user.balance = Libs.ResourcesLib.userRes("balance").value();
  user.wallet = User.getProperty("wallet");

  user.addBalance = function(amount) {
    Libs.ResourcesLib.userRes("balance").add(amount)
  }
}

readUserData();

var Admin = AdminPanel.getFieldValue({
  panel_name: "AdminInfo", // panel adı
  field_name: "ADMIN_ID" // alan adı
})

// /setup için ilk çalıştırmada bu satırları yorum satırı yapmanız gerekir
if((command)&&(command.folder == "Admin" && user.telegramid != Admin)){
  // sadece admin Admin Panel klasöründeki komutları çalıştırabilir
  // admin için ortak bjs burada
  return
}
