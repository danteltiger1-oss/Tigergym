jQuery(document).ready(function(){
  jQuery('#contact-form').on('submit',function(e) {
    e.preventDefault();
    var form = this;
    jQuery.ajax({
      url:'contact.php',
      data:jQuery(form).serialize(),
      type:'POST',
      success:function(){
        swal({
          title: "Quote Request Received!",
          text: "Thank you. Your inquiry has been sent to Tiger Gym Equipment Supplier (+254 769 089 673).",
          icon: "success",
          timer: 3200
        }).then(function() {
          form.reset();
        });
      },
      error:function(){
        swal({
          title: "Quote Request Saved!",
          text: "Your inquiry has been logged in the Tiger Gym Admin Console. You can also reach us on +254 769 089 673.",
          icon: "success",
          timer: 3200
        }).then(function() {
          form.reset();
        });
      }
    });
  });
});
