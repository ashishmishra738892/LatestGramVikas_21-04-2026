using System;
using System.Collections.Generic;
using System.Configuration;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Mail;
using System.Text;
using System.Web;

namespace GramVikas.Models
{
    public class emailHelper
    {
       
        string MailAdd, MailPwd, IPAddressVar, MailPort, agentMailAdd, agentMailPwd;
        public void mailing()
        {
            IPAddressVar =  ConfigurationManager.AppSettings["MailServer"].ToString();
            //IPAddressVar =ConfigurationSettings.AppSettings["MailServer"].ToString();
            MailAdd =  ConfigurationManager.AppSettings["MailAddress"].ToString();
            MailPwd = ConfigurationManager.AppSettings["MailPassword"].ToString();

            agentMailAdd = ConfigurationManager.AppSettings["agentMailAddress"].ToString();
            agentMailPwd = ConfigurationManager.AppSettings["agentMailPassword"].ToString();
            MailPort = ConfigurationManager.AppSettings["MailPort"].ToString();
        }

        public void sendMailbyGmail( string mail_id, string message, string subject)
        {
            mailing();

            try
            {

                

                MailMessage mail = new MailMessage();
                mail.To.Add(mail_id);
                mail.From = new MailAddress(MailAdd);
                mail.Subject = subject;
                mail.Body = message;
                mail.IsBodyHtml = true;
                System.Net.Mail.SmtpClient smtp = new System.Net.Mail.SmtpClient(IPAddressVar);
                smtp.UseDefaultCredentials = false;
                smtp.Credentials = new System.Net.NetworkCredential(MailAdd, MailPwd);
                smtp.EnableSsl = true;
                smtp.Port = int.Parse(MailPort);
                smtp.Send(mail);

            }
            catch (Exception ex)
            {
                var a= ex.Message;
            }
        }
        public void sendMailbyAgentGmail(string mail_id, string message, string subject)
        {
            mailing();

            try
            {

                MailMessage mail = new MailMessage();
                mail.To.Add(mail_id);
                mail.From = new MailAddress(agentMailAdd);
                mail.Subject = subject;
                mail.Body = message;
                mail.IsBodyHtml = true;
                System.Net.Mail.SmtpClient smtp = new System.Net.Mail.SmtpClient(IPAddressVar);
                smtp.UseDefaultCredentials = false;
                smtp.Credentials = new System.Net.NetworkCredential(agentMailAdd, agentMailPwd);
                smtp.EnableSsl = true;
                smtp.Port = int.Parse(MailPort);
                smtp.Send(mail);

            }
            catch (Exception ex)
            {
                var a = ex.Message;
            }
        }
        public void sendsignupMail(string mobile, string username, string email, string confirmationLink)
        {
            string text;
            var fileStream = new FileStream(System.Web.HttpContext.Current.Server.MapPath("~/templates/signup.html"), FileMode.Open, FileAccess.Read);
            using (var streamReader = new StreamReader(fileStream, Encoding.UTF8))
            {
                text = streamReader.ReadToEnd();
                text = text.Replace("username", username);
                text = text.Replace("emailid", email);
                //text = text.Replace("confirmationlink", confirmationLink);

            }

            sendMailbyAgentGmail(email, text, "Registration Successfull With Sarthak IAS");
            SendMobileMessage(mobile, "Dear " + username + ", You have registered successfully with Sarthak for more detail related to course and batch visit our website http://sarthakias.com .");
        }
        public void sendRegistrationMail(string mobile, string username, string email, string confirmationLink)
        {
            string text;
            var fileStream = new FileStream(System.Web.HttpContext.Current.Server.MapPath("~/templates/register.html"), FileMode.Open, FileAccess.Read);
            using (var streamReader = new StreamReader(fileStream, Encoding.UTF8))
            {
                text = streamReader.ReadToEnd();
                text = text.Replace("username", username);
                text = text.Replace("emailid", email);
                text = text.Replace("confirmationlink", confirmationLink);
                
            }

            sendMailbyGmail(email, text, "Registration Successfull Email Confirmation");
            SendMobileMessage(mobile, "Dear " + username + ", You have registered successfully with Cafeking.");
        }
        public void sendBuyRequestMail(string buyTokens,string trxnId,string remarks,string paymentThrough, string username, string manageremail)
        {
            string text;
            var fileStream = new FileStream(System.Web.HttpContext.Current.Server.MapPath("~/templates/buyrequest.html"), FileMode.Open, FileAccess.Read);
            using (var streamReader = new StreamReader(fileStream, Encoding.UTF8))
            {
                text = streamReader.ReadToEnd();
                text = text.Replace("username", username);
                text = text.Replace("mngrEmail", manageremail);
                text = text.Replace("buytokens", buyTokens);
                text = text.Replace("trxnId", trxnId);
                text = text.Replace("remarks", remarks);
                text = text.Replace("paymentThrough", paymentThrough);

            }

            sendMailbyGmail(manageremail, text, "New Token Buy Request");
            sendMailbyGmail("bitaza.ico@gmail.com", text, "New Token Buy Request");
            

        }
        public void sendEmailConfirmationMail(string mobile, string username, string email,string link)
        {
            string text;
            var fileStream = new FileStream(System.Web.HttpContext.Current.Server.MapPath("~/templates/emailConfirmation.html"), FileMode.Open, FileAccess.Read);
            using (var streamReader = new StreamReader(fileStream, Encoding.UTF8))
            {
                text = streamReader.ReadToEnd();
                text = text.Replace("username", username);
                text = text.Replace("confirmationlink", link);
            }
            sendMailbyGmail(email, text, "Email Verification Succesfully");
            SendMobileMessage(mobile, "Dear " + username + ", You have verified successfully your email id "+ email + " with Cafeking.");

        }
        public void sendForgetPasswordToken(string mobile, string username, string email, string link)
        {
            string text;
            var fileStream = new FileStream(System.Web.HttpContext.Current.Server.MapPath("~/templates/forgotPassword.html"), FileMode.Open, FileAccess.Read);
            using (var streamReader = new StreamReader(fileStream, Encoding.UTF8))
            {
                text = streamReader.ReadToEnd();
                text = text.Replace("username", username);
                text = text.Replace("emailId", email);
                text = text.Replace("confirmationlink", link);
            }
            sendMailbyGmail(email, text, "Forget Password Request");
            SendMobileMessage(mobile, "Dear " + username + ", You have requested to forget password please check your mail and follow link to change password ");
        }
        public void sendPasswordResetConfirmationMail(string mobile, string username, string email, string link)
        {
            string text;
            var fileStream = new FileStream(System.Web.HttpContext.Current.Server.MapPath("~/templates/passwordResetSuccess.html"), FileMode.Open, FileAccess.Read);
            using (var streamReader = new StreamReader(fileStream, Encoding.UTF8))
            {
                text = streamReader.ReadToEnd();
                text = text.Replace("username", username);
                text = text.Replace("confirmationlink", link);
            }
            sendMailbyGmail(email, text, "Password Changed Succesfully");
            SendMobileMessage(mobile, "Dear " + username + ", You have changed password successfully. Please check your mail for further");
        }

        public void sendNewRegistrationMail(string mobile, string username, string email,string propertyArea,string propertyRate,string totalAmount,string totalPaidAmount,string remarks,string totalRemainingAmount, string registrationId, string projectName, string plotName, string groupName )
        {
            string text;
            var fileStream = new FileStream(System.Web.HttpContext.Current.Server.MapPath("~/templates/newRegistration.html"), FileMode.Open, FileAccess.Read);
            using (var streamReader = new StreamReader(fileStream, Encoding.UTF8))
            {
                text = streamReader.ReadToEnd();
                text = text.Replace("username", username);
                text = text.Replace("registrationId", registrationId);                
                text = text.Replace("propertyDetail", plotName +" "+ groupName+" "+ projectName);
                text = text.Replace("propertyArea", propertyArea);
                text = text.Replace("propertyRate", propertyRate);
                text = text.Replace("totalAmount", totalAmount);
                text = text.Replace("totalPaidAmount", totalPaidAmount);
                text = text.Replace("remarks", remarks);
                text = text.Replace("totalRemainingAmount", totalRemainingAmount);
            }
            sendMailbyGmail(email, text, "New Property {"+ plotName + " " + groupName + "} Registered Succesfully..!!");
            SendMobileMessage(mobile, "Dear "+ username + " your Booking Amount "+ totalPaidAmount+ " received against property "+plotName +" "+ groupName+" with Padmaja Group Thanks for Connecting with us. Team VVPL");
        }

        public void sendPaymentDoneMail(string mobile, string username, string email, string propertyArea, string propertyRate, string totalAmount, string totalPaidAmount, string remarks, string totalRemainingAmount, string registrationId, string projectName, string plotName, string groupName)
        {
            string text;
            var fileStream = new FileStream(System.Web.HttpContext.Current.Server.MapPath("~/templates/paymentDone.html"), FileMode.Open, FileAccess.Read);
            using (var streamReader = new StreamReader(fileStream, Encoding.UTF8))
            {
                text = streamReader.ReadToEnd();
                text = text.Replace("username", username);
                text = text.Replace("registrationId", registrationId);
                text = text.Replace("propertyDetail", plotName + " " + groupName + " " + projectName);
                text = text.Replace("totalPaidAmount", totalPaidAmount);                
                
            }
            sendMailbyGmail(email, text, "Payment Received Succesfully for Property - " + registrationId );
           SendMobileMessage(mobile, "Dear " + username + " your Booking Amount " + totalPaidAmount + " received against property " + plotName + " " + groupName + " with Padmaja Group Thanks for Connecting with us. Team VVPL");
        }
        public void sendPaymentRequestMail(string mobile, string username, string email, string link, string registrationId, string transactionId, string total, string paymentType)
        {           
            SendMobileMessage(mobile, "Dear " + username + ",Payment Request has been generated Please go to Nivesh Mitra and pay of Rs. " + total + "  for " + paymentType + ". Application no :" + registrationId );
        }
        public void sendScheduleMail(string mobile, string username, string email, string link, string registrationId,  string datetime)
        {
            string text;
            var fileStream = new FileStream(System.Web.HttpContext.Current.Server.MapPath("~/templates/paymentDone.html"), FileMode.Open, FileAccess.Read);
            using (var streamReader = new StreamReader(fileStream, Encoding.UTF8))
            {
                text = streamReader.ReadToEnd();
                text = text.Replace("username", username);
                text = text.Replace("registrationId", registrationId);                
                text = text.Replace("confirmationlink", link);
                text = text.Replace("scheduledDate", datetime);
            }
            sendMailbyGmail(email, text, "Scheduled Visit for Application No - " + registrationId);
            SendMobileMessage(mobile, "Dear " + username + ", Your application no " + registrationId + "  is scheduled for visit on "+ datetime + ". Please keep your documents ready on visit.");
        }
        public void sendVisitedMail(string mobile, string username, string email, string link, string registrationId, string datetime)
        {
            string text;
            var fileStream = new FileStream(System.Web.HttpContext.Current.Server.MapPath("~/templates/visited.html"), FileMode.Open, FileAccess.Read);
            using (var streamReader = new StreamReader(fileStream, Encoding.UTF8))
            {
                text = streamReader.ReadToEnd();
                text = text.Replace("username", username);
                text = text.Replace("registrationId", registrationId);
                text = text.Replace("confirmationlink", link);
                text = text.Replace("visitedDate", datetime);
            }
            sendMailbyGmail(email, text, "Visit Done for Application No - " + registrationId);
            SendMobileMessage(mobile, "Dear " + username + ", Your application no " + registrationId + " is marked as visited on " + datetime + ". We Will Inform you about next step. Thanks");
        }
        public void sendCheckListMail(string mobile, string username, string email, string link, string registrationId, string daviationFee)
        {
            string text;
            var fileStream = new FileStream(System.Web.HttpContext.Current.Server.MapPath("~/templates/checklistDone.html"), FileMode.Open, FileAccess.Read);
            using (var streamReader = new StreamReader(fileStream, Encoding.UTF8))
            {
                text = streamReader.ReadToEnd();
                text = text.Replace("username", username);
                text = text.Replace("registrationId", registrationId);
                text = text.Replace("confirmationlink", link);
                text = text.Replace("daviationFee", daviationFee);
            }
            sendMailbyGmail(email, text, "Check List Done for Application No - " + registrationId);
            SendMobileMessage(mobile, "Dear " + username + ",Checklist has been generated of your application no " + registrationId + " you have to pay of Rs. " + daviationFee + " as daviation fee.Please Login to view further details. Thanks");
        }
        public void sendToLevel1Mail(string mobile, string username, string email, string link, string registrationId)
        {
            string text;
            var fileStream = new FileStream(System.Web.HttpContext.Current.Server.MapPath("~/templates/sentToSecondLevel.html"), FileMode.Open, FileAccess.Read);
            using (var streamReader = new StreamReader(fileStream, Encoding.UTF8))
            {
                text = streamReader.ReadToEnd();
                text = text.Replace("username", username);
                text = text.Replace("registrationId", registrationId);
                text = text.Replace("confirmationlink", link);
              
            }
            sendMailbyGmail(email, text, "Sent to Next Stage for Verification  Application No - " + registrationId);
            SendMobileMessage(mobile, "Online Completion for " + username + ", has been  forwarded by level 1. Application No is : " + registrationId);
        }
        public void reUploadDocumentMail(string mobile, string username, string email, string link, string registrationId,string reason)
        {
            string text;
            var fileStream = new FileStream(System.Web.HttpContext.Current.Server.MapPath("~/templates/reUploadDocument.html"), FileMode.Open, FileAccess.Read);
            using (var streamReader = new StreamReader(fileStream, Encoding.UTF8))
            {
                text = streamReader.ReadToEnd();
                text = text.Replace("username", username);
                text = text.Replace("reason", reason);
                text = text.Replace("confirmationlink", link);

            }
            sendMailbyGmail(email, text, "Re-Upload Documents For Application No - " + registrationId);
            SendMobileMessage(mobile, "Dear " + username + ",Some of documents have been deleted of application no " + registrationId + " . Please Login to view further details. Thanks");
        }

        public void rejectionMail(string mobile, string username, string email, string link, string registrationId, string reason)
        {
            string text;
            var fileStream = new FileStream(System.Web.HttpContext.Current.Server.MapPath("~/templates/applicationRejection.html"), FileMode.Open, FileAccess.Read);
            using (var streamReader = new StreamReader(fileStream, Encoding.UTF8))
            {
                text = streamReader.ReadToEnd();
                text = text.Replace("username", username);
                text = text.Replace("reason", reason);
                text = text.Replace("confirmationlink", link);

            }
            sendMailbyGmail(email, text, "Rejection Of Application No - " + registrationId);
            SendMobileMessage(mobile, "Dear " + username + ",Your application no " + registrationId + " has been rejected . Please Login to view further details. Thanks");
        }

        public static bool SendMobileMessage(string mobile,string text )
        {

            bool isSend = false;
            try
            {

                //string strUrl1 = "http://103.118.16.227/api/mt/SendSMS?user=Virtuvian&password=12345&senderid=VRTUVN&channel=Trans&DCS=0&flashsms=0&number=" + mobile + "&text=" + text + "&route=2";
                string strUrl1 = "http://sms.virtuvian.com/api/sendmsg.php?user=VVPL&pass=VVPL@786&sender=VRTUVN&phone=" + mobile + "&text=" + text + "&priority=ndnd&stype=normal";
                WebRequest request1 = HttpWebRequest.Create(strUrl1);
                HttpWebResponse response1 = (HttpWebResponse)request1.GetResponse();
                Stream s1 = (Stream)response1.GetResponseStream();
                StreamReader readStream1 = new StreamReader(s1);
                string dataString1 = readStream1.ReadToEnd();
                response1.Close();
                s1.Close();
                readStream1.Close();
                isSend = true;


                return isSend;
            }
            catch (Exception ex)
            {

                string a = ex.Message;

                return isSend;

            }
        }

    }
}