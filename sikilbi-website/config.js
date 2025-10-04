var apiUrl = "https://testapi.skilbi.com/common/contactus";
var redirectUrl = "https://app.skilbi.com/";
console.log($(location).attr("hostname"));
if ($(location).attr("hostname") === "skilbi.com") {
  redirectUrl = "https://app.skilbi.com/";
  var apiUrl = "https://api.skilbi.com/api/common/contactus";
} else {
  redirectUrl = "https://testapp.skilbi.com/";
  apiUrl = "https://testapi.skilbi.com/common/contactus";
}

//signup
var signupButtonElement = $(".joinNow");
signupButtonElement.click((e) => {
  e.preventDefault();
  $(location).prop("href", redirectUrl + "signup");
});

//signin
var signinButtonElement = $(".signin");
signinButtonElement.click((e) => {
  e.preventDefault();
  $(location).prop("href", redirectUrl + "signin");
});

//joinNowindividual
var signupButtonElement = $(".joinNowindividual");
signupButtonElement.click((e) => {
  e.preventDefault();
  $(location).prop("href", redirectUrl + "signup/individual");
});

//joinNowinstitution
var signupButtonElement = $(".joinNowinstitution");
signupButtonElement.click((e) => {
  e.preventDefault();
  $(location).prop("href", redirectUrl + "signup/institution");
});
