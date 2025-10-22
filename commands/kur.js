/*CMD
  command: kur
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

var panel = {
  title: "Admin Information",
  description: "Enter your Admin ID here",
  index: 0,
  icon: "key",
  button_title: "SAVE",
  fields: [
    {
      name: "ADMIN_ID",
      title: "Admin ID",
      description: "You can find your Admin ID using BJS",
      type: "string",
      placeholder: "Enter your Admin ID"
    }
  ]
};

AdminPanel.setPanel({
  panel_name: "AdminInfo",
  data: panel
});
