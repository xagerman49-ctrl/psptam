/*CMD
  command: /about
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 🌐 hakkında
  group: 
CMD*/

/*CMD
  command: /about
  help: Botun amacı ve işleyişi hakkında bilgi
  need_reply: false
  folder: Info
CMD*/

Bot.sendMessage(
"📘 *Proje Hakkında*\n\n" +
"💼 Platform, kripto para piyasasında faaliyet gösteren bir *algoritmik ticaret sistemi* üzerine kuruludur.\n" +
"Kullanıcı mevduatları *ortak bir yatırım portföyünde birleştirilir* ve *otomatik ticaret algoritmaları* tarafından yönetilir.\n\n" +
"📊 Sistem tarafından üretilen kâr, her katılımcının bakiyesine *orantılı pay prensibine göre* dağıtılır (yaklaşık %2–3).\n\n" +
"👥 *Referans Programı:*\n" +
"• 5 aktif referansı olan kullanıcılar *%2,5 günlük kazanç* elde eder.\n" +
"• 10 veya daha fazla aktif referansı olan kullanıcılar *%3 günlük kazanç* elde eder.\n" +
"• Ayrıca, her davet edilen referans için *5 USDT bonus* verilir.\n\n" +
"💸 *Çok Katmanlı Referans Kazançları:*\n" +
"• *Seviye 1 referanslarınızın* ürettiği *günlük kârın %5'ini* kazanırsınız.\n" +
"• *Seviye 2 referanslarınızın* ürettiği *günlük kârın %2'sini* kazanırsınız.\n\n" +
"⚠️ *Uyarı:*\n" +
"Kripto para piyasası son derece değişken ve riskli bir finansal ortamdır. Kâr oranları piyasa koşullarına bağlı olarak değişebilir ve sabit gelir garanti edilmez.",
{ parse_mode: "Markdown" }
);
