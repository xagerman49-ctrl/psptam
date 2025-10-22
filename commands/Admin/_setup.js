/*CMD
  command: /setup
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

// Not!
// Lütfen setup öncesi @ komutunu değiştirin

var panel = AdminPanel.getPanel("AdminInfo");
if(panel) {
  // zaten kurulu
  // setup'u tekrar çalıştırmak istiyorsanız bunu kaldırmanız gerekir
}

var panel = {
// Panel başlığı
title: "Seçenekler",
description: "Lütfen burada admin ile ilgili bilgilerinizi doldurun",
// sıra indeksi
index: 0,
icon: "lock",
// kaydet buton başlığı - varsayılan "SAVE"
button_title: "KAYDET",
// kaydetme sırasında çağrılan komut
// gerekli değil
/* on_saving:{
command: "/on-saving",
// kullanıcı gerekiyorsa
user_id: user_id // Bot.sendMessage(user.id) ile alın
},
*/

// Bu Panel için alanlar
// burada sadece 1 alan değil, birkaç alan var
fields: [
{
name: "ADMIN_ID",
title: "Admin ID",
description:
"Admin ID'nizi BJS Bot.sendMessage(user.id) ile alabilirsiniz",
type: "string",
placeholder: "Admin ID'niz"
// value: 100,   // varsayılan değer
// hidden: true  // gizli alan gerekiyorsa. Varsayılan false
},
{
name: "withdraw_channel",
title: "Çekim Kanalı Kullanıcı Adı",
description:
"Ödeme kanalınızın kullanıcı adını ayarlayın, botun orada gönderi yapma yetkisi ile admin olduğundan emin olun.",
type: "string",
placeholder: "@KanalKullaniciAdi"
// value: 100,   // varsayılan değer
// hidden: true  // gizli alan gerekiyorsa. Varsayılan false
},
{
name: "minimum_withdraw",
title: "Minimum Çekim Ayarları",
description: "Minimum Çekim Tutarınızı ayarlayın",
type: "integer",
placeholder: "Sadece Tam Sayı!"
// value: 100,   // varsayılan değer
// hidden: true  // gizli alan gerekiyorsa. Varsayılan false
},
{
name: "bonus",
title: "Bonus Miktarı",
description: "Günlük bonus miktarınızı ayarlayın",
type: "integer",
placeholder: "Sadece Tam Sayı"
// value: 100,   // varsayılan değer
// hidden: true  // gizli alan gerekiyorsa. Varsayılan false
},
{
name: "bonus_cooldown",
title: "Günlük Bonus Süresi",
description:
"Günlük bonus sürenizi saat cinsinden ayarlayın, kullanıcılar bir bonus aldıktan sonra bir sonraki bonus için x saat bekleyecek",
type: "integer",
placeholder: "Bonus Süresi: Saat",
value: 24 // varsayılan değer
// hidden: true  // gizli alan gerekiyorsa. Varsayılan false
},
{
name: "refer_commision",
title: "Referans Bonusu",
description: "Referans bonusunuzu burada ayarlayın",
type: "integer",
placeholder: "Sadece Tam Sayı!"
// value: 100,   // varsayılan değer
// hidden: true  // gizli alan gerekiyorsa. Varsayılan false
},
{
name: "currency",
title: "Para Birimi Adı",
description: "Para birimi adınızı ayarlayın",
type: "string",
placeholder: "USD, BTC, INR, vb."
// value: 100,   // varsayılan değer
// hidden: true  // gizli alan gerekiyorsa. Varsayılan false
}

// başka alanlar burada  
// gerekirse  
// ...

]
}

AdminPanel.setPanel({
panel_name: "AdminInfo",
data: panel
// force: true // varsayılan false - alan değerlerini kaydet
})

Bot.sendMessage(
"Admin Paneli uygulamada oluşturuldu, lütfen gerekli bilgileri doldurun."
)
