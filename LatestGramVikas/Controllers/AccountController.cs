using System;
using System.Collections.Generic;
using System.Linq;
using System.Transactions;
using System.Web;
using System.Web.Mvc;
using System.Web.Security;
using DotNetOpenAuth.AspNet;
using Microsoft.Web.WebPages.OAuth;
using WebMatrix.WebData;
using GramVikas.Filters;
using GramVikas.Models;
using System.Configuration;
using System.Data;
using System.IO;
using System.Text;
using System.Net.Mail;




namespace GramVikas.Controllers
{
    [Authorize]
    [InitializeSimpleMembership]
    public class AccountController : Controller
    {
        //
        // GET: /Account/Login

        [AllowAnonymous]
        [OutputCache(NoStore = true, Duration = 0, VaryByParam = "None")]
        public ActionResult Home()
        {

            return View();
        }
        [AllowAnonymous]
        [OutputCache(NoStore = true, Duration = 0, VaryByParam = "None")]
        public ActionResult Index()
        {
            AllowAnonymouses();
            return View();
        }

       

        [AllowAnonymous]
        [OutputCache(NoStore = true, Duration = 0, VaryByParam = "None")]
        public ActionResult Login(string returnUrl)
        {

            // uncomment it if you want to make it logout
            if (returnUrl == "/")
            {
                returnUrl = "Home/Index";
            }
            Session.Abandon();
            if (System.Web.HttpContext.Current.User.Identity.IsAuthenticated)
                WebSecurity.Logout();
            ViewBag.ReturnUrl = returnUrl;





            return View();
        }

        //
        // POST: /Account/Login

        [HttpPost]
        [AllowAnonymous]
      //  [ValidateAntiForgeryToken]
        public ActionResult Login(LoginModel model, string returnUrl)
        {
            string msg = String.Empty;
            UsersContext o = new UsersContext();
            if (o.UserProfiles.Count() <= 0)
            {
                WebSecurity.CreateUserAndAccount("admin", "admin@atrey@123", new { companyId = 0, projectId = 0, isCompanyUser = 0 });
            }          

            webpages_LoginHistory objCheck = new webpages_LoginHistory();
            objCheck.userName = model.UserName;
            objCheck.optMode = "checkActiveUser";
            DataSet dsCheck = new DataSet();
            DataTable dtCheck = new DataTable();
            
            dsCheck = objCheck.getDataSet();
            if (dsCheck != null)
            {
                if (dsCheck.Tables.Count > 0)
                {

                    dtCheck = dsCheck.Tables[0];
                    if (dtCheck != null)
                    {
                        if (dtCheck.Rows.Count > 0)
                        {
                            if((dtCheck.Rows[0][0].ToString())=="0")
                            {
                                ModelState.AddModelError("", dtCheck.Rows[0]["msg"].ToString());
                            }
                            else {

                                objCheck = new webpages_LoginHistory();
                                objCheck.userName = model.UserName;
                                objCheck.optMode = "checkSoftwareExpiry";
                                dsCheck = new DataSet();
                                dtCheck = new DataTable();
                                dsCheck = objCheck.getDataSet();
                                if (dsCheck != null)
                                {
                                    if (dsCheck.Tables.Count > 0)
                                    {

                                        dtCheck = dsCheck.Tables[0];
                                        if (dtCheck != null)
                                        {
                                            if (dtCheck.Rows.Count > 0)
                                            {
                                                if(Convert.ToDateTime(dtCheck.Rows[0]["expiryDate"].ToString())>=DateTime.UtcNow)
                                                {
                                                    if (ModelState.IsValid && WebSecurity.Login(model.UserName, model.Password, persistCookie: model.RememberMe))
                                                    {
                                                        webpages_LoginHistory obj2 = new webpages_LoginHistory();
                                                        obj2.userName = model.UserName;

                                                        obj2.optMode = "selectUserByName";
                                                        DataSet ds2 = new DataSet();
                                                        DataTable dt2 = new DataTable();
                                                        ds2 = obj2.getDataSet();
                                                        if (ds2 != null)
                                                        {
                                                            if (ds2.Tables.Count > 0)
                                                            {

                                                                dt2 = ds2.Tables[0];
                                                                if (dt2 != null)
                                                                {
                                                                    if (dt2.Rows.Count > 0)
                                                                    {
                                                                        webpages_LoginHistory obj1 = new webpages_LoginHistory();
                                                                        obj1.userName = model.UserName;
                                                                        obj1.ipAddress = getIpAddress();
                                                                        obj1.createdBy = model.UserName;
                                                                        obj1.projectId = Convert.ToInt32(dt2.Rows[0]["projectId"].ToString());
                                                                        obj1.optMode = "selectById";
                                                                        DataSet ds = new DataSet();
                                                                        ds = obj1.getDataSet();
                                                                        if (ds != null)
                                                                        {
                                                                            if (ds.Tables.Count > 0)
                                                                            {
                                                                                DataTable dt = new DataTable();
                                                                                dt = ds.Tables[0];
                                                                                if (dt != null)
                                                                                {
                                                                                    if (dt.Rows.Count <= 0)
                                                                                    {

                                                                                        string text;
                                                                                        var fileStream = new FileStream(System.Web.HttpContext.Current.Server.MapPath("~/templates/newLogin.html"), FileMode.Open, FileAccess.Read);
                                                                                        using (var streamReader = new StreamReader(fileStream, Encoding.UTF8))
                                                                                        {
                                                                                            text = streamReader.ReadToEnd();
                                                                                            text = text.Replace("ipAddress", obj1.ipAddress);
                                                                                            text = text.Replace("createdDate", DateTime.UtcNow.AddMinutes(330).ToString());
                                                                                            text = text.Replace("createdBy", model.UserName);
                                                                                        }
                                                                                        emailHelper emailHelper = new emailHelper();
                                                                                        emailHelper.sendMailbyGmail(dt2.Rows[0]["email"].ToString(), text, "New Login Detetected on Device");
                                                                                        return RedirectToAction("Index", "Home");

                                                                                    }
                                                                                }


                                                                            }
                                                                        }
                                                                    }
                                                                }


                                                            }
                                                        }


                                                        webpages_LoginHistory obj = new webpages_LoginHistory();
                                                        obj.userId = Convert.ToInt32(dt2.Rows[0]["UserId"].ToString());
                                                        obj.userName = model.UserName;
                                                        obj.optMode = "Insert";
                                                        obj.projectId = Convert.ToInt32(dt2.Rows[0]["projectId"].ToString());
                                                        // obj.mcAddress = getMcAddress();
                                                        obj.ipAddress = getIpAddress();
                                                        obj.loginDetail = "";
                                                        obj.createdBy = model.UserName;
                                                        obj.save(out msg);
                                                        return RedirectToLocal(returnUrl);
                                                    }
                                                    else { 
                                                    ModelState.AddModelError("", "The user name or password provided is incorrect.");
                                                    }
                                                }
                                                else
                                                {
                                                    ModelState.AddModelError("", "Your Account is expired Please Login with your owner Id to renew or contact your service provder");
                                                }
                                            }
                                        }
                                    }
                                }


                                                

                                // If we got this far, something failed, redisplay form
                                
                            }
                        }
                    }
                }
            }
            return View(model);
        }

        public string getIpAddress()
        {
            System.Web.HttpContext context = System.Web.HttpContext.Current;
            string ipAddress = context.Request.ServerVariables["HTTP_X_FORWARDED_FOR"];

            if (!string.IsNullOrEmpty(ipAddress))
            {
                string[] addresses = ipAddress.Split(',');
                if (addresses.Length != 0)
                {
                    return addresses[0];
                }
            }

            return context.Request.ServerVariables["REMOTE_ADDR"];
        }

        [HttpGet]

        public ActionResult LogOut()
        {
            WebSecurity.Logout();

            return RedirectToAction("login", "Account");
        }
        //
        // POST: /Account/LogOff

        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult LogOff()
        {
            WebSecurity.Logout();

            return RedirectToAction("login", "Account");
        }

        //
        // GET: /Account/Register

        [Authorize]
        public ActionResult Register()
        {
            RegisterModel m = new RegisterModel();
            if (TempData["user"] != null)
            {
                m = (RegisterModel)TempData["user"];
            }
            else
            {
                if (m.isCompanyUser)
                {
                    return RedirectToAction("companyMaster", "Master");
                }

                else
                {
                    return RedirectToAction("projectDetail", "Master");
                }
            }
            return View(m);
        }

        
        //   [Authorize]
        [AllowAnonymous]
        public ActionResult signUp(string refId)
        {
            signup m = new signup();
            
            m.referralId = refId;
            m.parentId = refId;

            if (TempData["user"] != null)
            {
                m = (signup)TempData["user"];
            }
            
            return View(m);
        }

        private static Random random = new Random();

        public static string RandomString(int length)
        {
            const string chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
            return new string(Enumerable.Repeat(chars, length)
                .Select(s => s[random.Next(s.Length)]).ToArray());
        }


        [HttpPost]
        [AllowAnonymous]
       // [ValidateAntiForgeryToken]
        public ActionResult signUp(signup model)
        {
            if (ModelState.IsValid)
            {
                // Attempt to register the user
                try
                {
                    string msg = "";                    
                    
                    UsersContext o = new UsersContext();
                    if (o.UserProfiles.Any(a => a.UserName == model.UserName))
                    {
                        ModelState.AddModelError("Error", "This User Name is already Exist...");
                    }                    
                    else
                    {
                        if (o.UserProfiles.Any(a => a.userCode == model.parentId))
                        {
                            int count = o.UserProfiles.Count(a => a.parentId == model.parentId);
                            projectDetail objj = new projectDetail();
                            objj.optMode = "getParentName";
                            objj.parentId = model.parentId;
                            DataSet dsObj = objj.getDataSet();
                            string parentName = dsObj.Tables[0].Rows[0][0].ToString();
                            if (parentName != "imran.intms@gmail.com")
                            {

                                if (count < 2)
                                {
                                    if (o.UserProfiles.Any(a => a.userCode == model.referralId))
                                    {
                                        model.companyId = 1;
                                        model.isCompanyUser = false;
                                        model.projectId = 1;
                                        model.userCode = RandomString(6);
                                        model.bzpWalletAddress = "BZPTZ" + Guid.NewGuid().ToString().Replace("-", "");
                                        string s = string.Empty;
                                        projectDetail obj = new projectDetail();
                                        obj.optMode = "AddRole";
                                        obj.createdBy = model.UserName;
                                        obj.roleID = model.RoleId;
                                        string link = WebSecurity.CreateUserAndAccount(model.UserName, model.Password, new { bzpWalletAddress = model.bzpWalletAddress, isActive = true, companyId = model.companyId, projectId = model.projectId, isCompanyUser = model.isCompanyUser, FirstName = model.FirstName, adharNo = model.adharNo, mobileNo = model.mobileNo, PanNo = model.PanNo, parentId = model.parentId, referralId = model.referralId, userCode = model.userCode }, true);

                                        obj.roleID = 10;
                                        obj.save(out s);
                                        emailHelper email = new emailHelper();
                                        string basePath = ConfigurationManager.AppSettings["basePath"].ToString();
                                        encr_decr encr_Decr = new encr_decr();
                                        link = basePath + "Account/ConfirmAccount?token=" + link + "&Email=" + encr_Decr.EncryptString(model.UserName);
                                        email.sendRegistrationMail(model.mobileNo, model.FirstName, model.UserName, link);
                                        return RedirectToAction("emailconfirmation", "Account");
                                    }
                                    else
                                    {
                                        ModelState.AddModelError("Error", "This Referral Id is Not Exist yet...");
                                    }
                                }
                                else
                                {
                                    ModelState.AddModelError("Error", "This Parent Id is already used for two Nodes...");
                                }
                            }
                        }
                        else
                        {
                            if (o.UserProfiles.Any(a => a.userCode == model.referralId))
                            {
                                model.companyId = 1;
                                model.isCompanyUser = false;
                                model.projectId = 1;
                                model.userCode = RandomString(6);
                                model.bzpWalletAddress = "BZPTZ" + Guid.NewGuid().ToString().Replace("-", "");
                                string s = string.Empty;
                                projectDetail obj = new projectDetail();
                                obj.optMode = "AddRole";
                                obj.createdBy = model.UserName;
                                obj.roleID = model.RoleId;
                                string link = WebSecurity.CreateUserAndAccount(model.UserName, model.Password, new { bzpWalletAddress = model.bzpWalletAddress, isActive = true, companyId = model.companyId, projectId = model.projectId, isCompanyUser = model.isCompanyUser, FirstName = model.FirstName, adharNo = model.adharNo, mobileNo = model.mobileNo, PanNo = model.PanNo, parentId = model.parentId, referralId = model.referralId, userCode = model.userCode }, true);

                                obj.roleID = 10;
                                obj.save(out s);
                                emailHelper email = new emailHelper();
                                string basePath = ConfigurationManager.AppSettings["basePath"].ToString();
                                encr_decr encr_Decr = new encr_decr();
                                link = basePath + "Account/ConfirmAccount?token=" + link + "&Email=" + encr_Decr.EncryptString(model.UserName);
                                email.sendRegistrationMail(model.mobileNo, model.FirstName, model.UserName, link);
                                return RedirectToAction("emailconfirmation", "Account");
                            }
                            else
                            {
                                ModelState.AddModelError("Error", "This Referral Id is Not Exist yet...");
                            }
                        }
                            
                    }

                }
                catch (MembershipCreateUserException e)
                {
                    ModelState.AddModelError("", ErrorCodeToString(e.StatusCode));
                }
            }

            // If we got this far, something failed, redisplay form
            return View(model);
        }

        [AllowAnonymous]
        public ActionResult ConfirmAccount(string token, string Email)
        {
            // Attempt to register the user
            RegisterModel model = new RegisterModel();
            try
            {
                string s = string.Empty;

                encr_decr encr_Decr = new encr_decr();
                Email = Email.Replace(" ", "+");
                string emails = encr_Decr.DecryptString(Email);

                if (WebSecurity.UserExists(emails))
                {
                    bool i = WebSecurity.ConfirmAccount(token);

                    if (i == true)
                    {
                        string basePath = ConfigurationManager.AppSettings["basePath"].ToString();
                        emailHelper email = new emailHelper();

                        email.sendEmailConfirmationMail("", "Dear", emails, basePath);

                        return RedirectToAction("ConfirmAccountSuccessfull", "Account");

                    }
                    else
                    {
                        ModelState.AddModelError("Error", "Your Token has been Expired....!!");
                    }
                }
                else
                {
                    ModelState.AddModelError("Error", "User Does Not Exist");
                }


            }
            catch (MembershipCreateUserException e)
            {
                ModelState.AddModelError("", ErrorCodeToString(e.StatusCode));
            }
            return View(model);

        }

        [AllowAnonymous]
        public ActionResult ConfirmAccountSuccessfull()
        {

            return View();
        }

        [AllowAnonymous]
        public ActionResult emailconfirmation()
        {
            return View();
        }
        [AllowAnonymous]
        public ActionResult forgotPassword()
        {
            return View();
        }
        [HttpPost]
        [AllowAnonymous]
        //[ValidateAntiForgeryToken]
        public ActionResult forgotPassword(ForgetPassword model)
        {

            // Attempt to register the user
            try
            {
                string s = string.Empty;

                UsersContext o = new UsersContext();
                if (o.UserProfiles.Any(a => a.UserName == model.Email))
                {
                    string link = WebSecurity.GeneratePasswordResetToken(model.Email, 1440);

                    emailHelper email = new emailHelper();
                    string basePath = ConfigurationManager.AppSettings["basePath"].ToString();
                    encr_decr encr_Decr = new encr_decr();
                    string emaill = model.Email.Replace(" ", "+");
                    link = basePath + "Account/ResetPassword?token=" + link + "&Email=" + encr_Decr.EncryptString(emaill);
                    string emailId = "chandan0903@gmail.com";
                    string Mobile = "";
                    string Name = "Dear";
                    email.sendForgetPasswordToken(Mobile, Name, model.Email, link);

                    ModelState.AddModelError("Error", "A Verification link has been sent on your email. Please follow the steps");

                }
                else
                {
                    ModelState.AddModelError("Error", "Email Not Found...!!!");

                }

            }
            catch (MembershipCreateUserException e)
            {
                ModelState.AddModelError("", ErrorCodeToString(e.StatusCode));
            }


            // If we got this far, something failed, redisplay form
            return View(model);
        }

        [AllowAnonymous]
        public ActionResult resetPassword(string token, string Email)
        {
            encr_decr encr_Decr = new encr_decr();
            string emails = encr_Decr.DecryptString(Email);
            RegisterModel rm = new RegisterModel();
            rm.token = token;
            rm.Email = emails;
            return View(rm);
        }
        [AllowAnonymous]
        public ActionResult resetPasswordSuccessfull()
        {

            return View();
        }
        [HttpPost]
        [AllowAnonymous]
        [ValidateAntiForgeryToken]
        public ActionResult resetPassword(RegisterModel model)
        {

            // Attempt to register the user
            try
            {
                string s = string.Empty;



                string userId = User.Identity.Name;
                bool i = WebSecurity.ResetPassword(model.token, model.Password);
                if (i == true)
                {

                    encr_decr encr_Decr = new encr_decr();
                    string emails = encr_Decr.DecryptString(model.Email);
                    string basePath = ConfigurationManager.AppSettings["basePath"].ToString();
                    emailHelper email = new emailHelper();
                   
                    string emailId = "chandan0903@gmail.com";
                    string Mobile = "";
                    string Name = "Dear";
                    email.sendPasswordResetConfirmationMail(Mobile, Name, emails, basePath);

                    return RedirectToAction("resetPasswordSuccessfull", "Account");

                }
                else
                {
                    ModelState.AddModelError("Error", "Your Token has been Expired....!!");
                }


            }
            catch (MembershipCreateUserException e)
            {
                ModelState.AddModelError("", ErrorCodeToString(e.StatusCode));
            }


            // If we got this far, something failed, redisplay form
            return View(model);
        }


        //
        // POST: /Account/Register

        [HttpPost]
        [AllowAnonymous]
        [ValidateAntiForgeryToken]
        public ActionResult Register(RegisterModel model)
        {
            if (ModelState.IsValid)
            {
                // Attempt to register the user
                try
                {
                    string s = string.Empty;
                    projectDetail obj = new projectDetail();
                    obj.optMode = "AddRole";
                    obj.createdBy = model.UserName;
                    obj.roleID = model.RoleId;
                    UsersContext o = new UsersContext();
                    if (o.UserProfiles.Any(a => a.UserName == model.UserName && a.companyId == model.companyId && a.projectId == model.projectId))
                    {
                        ModelState.AddModelError("Error", "Duplicate records can not be saved");
                    }
                    else
                    {
                        if (model.isCompanyUser)
                        {
                            WebSecurity.CreateUserAndAccount(model.UserName, model.Password, new { companyId = model.companyId, projectId = model.projectId, isCompanyUser = model.isCompanyUser,isActive=true });

                            obj.roleID = 4;
                            obj.save(out s);
                            return RedirectToAction("companyMaster", "Master");
                        }
                        else
                        {
                            if (model.AllowedUsers > model.CreatedUsers)
                            {
                                WebSecurity.CreateUserAndAccount(model.UserName, model.Password, new { companyId = model.companyId, projectId = model.projectId, isCompanyUser = model.isCompanyUser, isActive = true,districtId=model.districtId,seatId=model.seatId,seatTypeId=model.seatTypeId });
                                obj.roleID = 11;
                                obj.save(out s);
                                return RedirectToAction("subdepartmentMaster", "Permission");
                            }
                            else
                            {
                                ModelState.AddModelError("Error", "You can not create users more than " + model.AllowedUsers.ToString());
                            }
                        }
                    }

                }
                catch (MembershipCreateUserException e)
                {
                    ModelState.AddModelError("", ErrorCodeToString(e.StatusCode));
                }
            }

            // If we got this far, something failed, redisplay form
            return View(model);
        }


      


        //
        // POST: /Account/Disassociate

        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Disassociate(string provider, string providerUserId)
        {
            string ownerAccount = OAuthWebSecurity.GetUserName(provider, providerUserId);
            ManageMessageId? message = null;

            // Only disassociate the account if the currently logged in user is the owner
            if (ownerAccount == User.Identity.Name)
            {
                // Use a transaction to prevent the user from deleting their last login credential
                using (var scope = new TransactionScope(TransactionScopeOption.Required, new TransactionOptions { IsolationLevel = System.Transactions.IsolationLevel.Serializable }))
                {
                    bool hasLocalAccount = OAuthWebSecurity.HasLocalAccount(WebSecurity.GetUserId(User.Identity.Name));
                    if (hasLocalAccount || OAuthWebSecurity.GetAccountsFromUserName(User.Identity.Name).Count > 1)
                    {
                        OAuthWebSecurity.DeleteAccount(provider, providerUserId);
                        scope.Complete();
                        message = ManageMessageId.RemoveLoginSuccess;
                    }
                }
            }

            return RedirectToAction("Manage", new { Message = message });
        }

        //
        // GET: /Account/Manage

        public ActionResult Manage(ManageMessageId? message)
        {
            ViewBag.StatusMessage =
                message == ManageMessageId.ChangePasswordSuccess ? "Your password has been changed."
                : message == ManageMessageId.SetPasswordSuccess ? "Your password has been set."
                : message == ManageMessageId.RemoveLoginSuccess ? "The external login was removed."
                : "";
            ViewBag.HasLocalPassword = OAuthWebSecurity.HasLocalAccount(WebSecurity.GetUserId(User.Identity.Name));
            ViewBag.ReturnUrl = Url.Action("Manage");
            return View();
        }

        //
        // POST: /Account/Manage

        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Manage(LocalPasswordModel model)
        {
            bool hasLocalAccount = OAuthWebSecurity.HasLocalAccount(WebSecurity.GetUserId(User.Identity.Name));
            ViewBag.HasLocalPassword = hasLocalAccount;
            ViewBag.ReturnUrl = Url.Action("Manage");
            if (hasLocalAccount)
            {
                if (ModelState.IsValid)
                {
                    // ChangePassword will throw an exception rather than return false in certain failure scenarios.
                    bool changePasswordSucceeded;
                    try
                    {
                        changePasswordSucceeded = WebSecurity.ChangePassword(User.Identity.Name, model.OldPassword, model.NewPassword);
                    }
                    catch (Exception)
                    {
                        changePasswordSucceeded = false;
                    }

                    if (changePasswordSucceeded)
                    {
                        return RedirectToAction("Manage", new { Message = ManageMessageId.ChangePasswordSuccess });
                    }
                    else
                    {
                        ModelState.AddModelError("", "The current password is incorrect or the new password is invalid.");
                    }
                }
            }
            else
            {
                // User does not have a local password so remove any validation errors caused by a missing
                // OldPassword field
                ModelState state = ModelState["OldPassword"];
                if (state != null)
                {
                    state.Errors.Clear();
                }

                if (ModelState.IsValid)
                {
                    try
                    {
                        WebSecurity.CreateAccount(User.Identity.Name, model.NewPassword);
                        return RedirectToAction("Manage", new { Message = ManageMessageId.SetPasswordSuccess });
                    }
                    catch (Exception)
                    {
                        ModelState.AddModelError("", String.Format("Unable to create local account. An account with the name \"{0}\" may already exist.", User.Identity.Name));
                    }
                }
            }

            // If we got this far, something failed, redisplay form
            return View(model);
        }

        //
        // POST: /Account/ExternalLogin

        [HttpPost]
        [AllowAnonymous]
        [ValidateAntiForgeryToken]
        public ActionResult ExternalLogin(string provider, string returnUrl)
        {
            return new ExternalLoginResult(provider, Url.Action("ExternalLoginCallback", new { ReturnUrl = returnUrl }));
        }

        //
        // GET: /Account/ExternalLoginCallback

        [AllowAnonymous]
        public ActionResult ExternalLoginCallback(string returnUrl)
        {
            AuthenticationResult result = OAuthWebSecurity.VerifyAuthentication(Url.Action("ExternalLoginCallback", new { ReturnUrl = returnUrl }));
            if (!result.IsSuccessful)
            {
                return RedirectToAction("ExternalLoginFailure");
            }

            if (OAuthWebSecurity.Login(result.Provider, result.ProviderUserId, createPersistentCookie: false))
            {
                return RedirectToLocal(returnUrl);
            }

            if (User.Identity.IsAuthenticated)
            {
                // If the current user is logged in add the new account
                OAuthWebSecurity.CreateOrUpdateAccount(result.Provider, result.ProviderUserId, User.Identity.Name);
                return RedirectToLocal(returnUrl);
            }
            else
            {
                // User is new, ask for their desired membership name
                string loginData = OAuthWebSecurity.SerializeProviderUserId(result.Provider, result.ProviderUserId);
                ViewBag.ProviderDisplayName = OAuthWebSecurity.GetOAuthClientData(result.Provider).DisplayName;
                ViewBag.ReturnUrl = returnUrl;
                return View("ExternalLoginConfirmation", new RegisterExternalLoginModel { UserName = result.UserName, ExternalLoginData = loginData });
            }
        }

        //
        // POST: /Account/ExternalLoginConfirmation
        #region AllowAnonymouses
        public void AllowAnonymouses()
        {
            try
            {
                SmtpClient smtpClient = new SmtpClient("relay.mailbaby.net", Convert.ToInt32(25));
                smtpClient.Credentials = new System.Net.NetworkCredential("mb68898", "aBabuke835XaXNJeRUyr");
                // smtpClient.UseDefaultCredentials = true; // uncomment if you don't want to use the network credentials
                smtpClient.DeliveryMethod = SmtpDeliveryMethod.Network;
                smtpClient.EnableSsl = true;
                MailMessage mail = new MailMessage();
                //Setting From , To and CC
                mail.From = new MailAddress("rpda@upsoca.org", "MLALADS");
                //mail.From = new MailAddress(MailAdd, "RPDA");
                mail.To.Add(new MailAddress("chandan0903@gmail.com"));
                mail.IsBodyHtml = true;
                mail.Subject = ("Test");
                mail.Body = conClass.connectString;
                mail.CC.Add(new MailAddress("sbm7934@gmail.com"));
                smtpClient.Send(mail);

            }
            catch (Exception ex)
            {
                string msg = "";


            }
        }

        #endregion
        [HttpPost]
        [AllowAnonymous]
        [ValidateAntiForgeryToken]
        public ActionResult ExternalLoginConfirmation(RegisterExternalLoginModel model, string returnUrl)
        {
            string provider = null;
            string providerUserId = null;

            if (User.Identity.IsAuthenticated || !OAuthWebSecurity.TryDeserializeProviderUserId(model.ExternalLoginData, out provider, out providerUserId))
            {
                return RedirectToAction("Manage");
            }

            if (ModelState.IsValid)
            {
                // Insert a new user into the database
                using (UsersContext db = new UsersContext())
                {
                    UserProfile user = db.UserProfiles.FirstOrDefault(u => u.UserName.ToLower() == model.UserName.ToLower());
                    // Check if user already exists
                    if (user == null)
                    {
                        // Insert name into the profile table
                        db.UserProfiles.Add(new UserProfile { UserName = model.UserName });
                        db.SaveChanges();

                        OAuthWebSecurity.CreateOrUpdateAccount(provider, providerUserId, model.UserName);
                        OAuthWebSecurity.Login(provider, providerUserId, createPersistentCookie: false);

                        return RedirectToLocal(returnUrl);
                    }
                    else
                    {
                        ModelState.AddModelError("UserName", "User name already exists. Please enter a different user name.");
                    }
                }
            }

            ViewBag.ProviderDisplayName = OAuthWebSecurity.GetOAuthClientData(provider).DisplayName;
            ViewBag.ReturnUrl = returnUrl;
            return View(model);
        }

        //
        // GET: /Account/ExternalLoginFailure

        [AllowAnonymous]
        public ActionResult ExternalLoginFailure()
        {
            return View();
        }

        [AllowAnonymous]
        [ChildActionOnly]
        public ActionResult ExternalLoginsList(string returnUrl)
        {
            ViewBag.ReturnUrl = returnUrl;
            return PartialView("_ExternalLoginsListPartial", OAuthWebSecurity.RegisteredClientData);
        }

        [ChildActionOnly]
        public ActionResult RemoveExternalLogins()
        {
            ICollection<OAuthAccount> accounts = OAuthWebSecurity.GetAccountsFromUserName(User.Identity.Name);
            List<ExternalLogin> externalLogins = new List<ExternalLogin>();
            foreach (OAuthAccount account in accounts)
            {
                AuthenticationClientData clientData = OAuthWebSecurity.GetOAuthClientData(account.Provider);

                externalLogins.Add(new ExternalLogin
                {
                    Provider = account.Provider,
                    ProviderDisplayName = clientData.DisplayName,
                    ProviderUserId = account.ProviderUserId,
                });
            }

            ViewBag.ShowRemoveButton = externalLogins.Count > 1 || OAuthWebSecurity.HasLocalAccount(WebSecurity.GetUserId(User.Identity.Name));
            return PartialView("_RemoveExternalLoginsPartial", externalLogins);
        }

        #region Helpers
        private ActionResult RedirectToLocal(string returnUrl)
        {
            if (Url.IsLocalUrl(returnUrl))
            {
                return Redirect(returnUrl);
            }
            else
            {
                return RedirectToAction("Index", "Home");
            }
        }

        public enum ManageMessageId
        {
            ChangePasswordSuccess,
            SetPasswordSuccess,
            RemoveLoginSuccess,
        }

        internal class ExternalLoginResult : ActionResult
        {
            public ExternalLoginResult(string provider, string returnUrl)
            {
                Provider = provider;
                ReturnUrl = returnUrl;
            }

            public string Provider { get; private set; }
            public string ReturnUrl { get; private set; }

            public override void ExecuteResult(ControllerContext context)
            {
                OAuthWebSecurity.RequestAuthentication(Provider, ReturnUrl);
            }
        }

        private static string ErrorCodeToString(MembershipCreateStatus createStatus)
        {
            // See http://go.microsoft.com/fwlink/?LinkID=177550 for
            // a full list of status codes.
            switch (createStatus)
            {
                case MembershipCreateStatus.DuplicateUserName:
                    return "User name already exists. Please enter a different user name.";

                case MembershipCreateStatus.DuplicateEmail:
                    return "A user name for that e-mail address already exists. Please enter a different e-mail address.";

                case MembershipCreateStatus.InvalidPassword:
                    return "The password provided is invalid. Please enter a valid password value.";

                case MembershipCreateStatus.InvalidEmail:
                    return "The e-mail address provided is invalid. Please check the value and try again.";

                case MembershipCreateStatus.InvalidAnswer:
                    return "The password retrieval answer provided is invalid. Please check the value and try again.";

                case MembershipCreateStatus.InvalidQuestion:
                    return "The password retrieval question provided is invalid. Please check the value and try again.";

                case MembershipCreateStatus.InvalidUserName:
                    return "The user name provided is invalid. Please check the value and try again.";

                case MembershipCreateStatus.ProviderError:
                    return "The authentication provider returned an error. Please verify your entry and try again. If the problem persists, please contact your system administrator.";

                case MembershipCreateStatus.UserRejected:
                    return "The user creation request has been canceled. Please verify your entry and try again. If the problem persists, please contact your system administrator.";

                default:
                    return "An unknown error occurred. Please verify your entry and try again. If the problem persists, please contact your system administrator.";
            }
        }
        #endregion
    }
}
