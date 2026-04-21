using System;
using System.Configuration;
using System.Data;
using System.IO;
using System.Net;
using System.Security.Cryptography;
using System.Text;


namespace GramVikas.Models
{
    public class AccessKeyGenerator
    {
        // Function to generate a 13-digit alphanumeric salt
        private static string GenerateSalt(int length = 13)
        {
            const string chars = "abcdefghijklmnopqrstuvwxyz0123456789";
            var random = new Random();
            var salt = new char[length];

            for (int i = 0; i < salt.Length; i++)
            {
                salt[i] = chars[random.Next(chars.Length)];
            }

            return new string(salt);
        }

        // Function to calculate SHA512 hash
        private static string ComputeSHA512Hash(string input)
        {
            using (SHA512 sha512 = SHA512.Create())
            {
                byte[] bytes = sha512.ComputeHash(Encoding.UTF8.GetBytes(input));
                StringBuilder builder = new StringBuilder();
                foreach (byte b in bytes)
                {
                    builder.Append(b.ToString("x2"));
                }
                return builder.ToString();
            }
        }

        // Function to generate access key based on the given appKey
        public static string GenerateAccessKey(string appKey)
        {
            // Step 1: Generate a unique 13-digit alphanumeric salt
            string salt = GenerateSalt();

            // Step 2: Calculate SHA512 of appKey
            string sha512OfAppKey = ComputeSHA512Hash(appKey);

            // Step 3: Prefix the 13-digit salt to the SHA512(appKey)
            string saltPlusSHA512OfAppKey = salt + sha512OfAppKey;

            // Step 4: Calculate SHA512 of the result from step 3
            string sha512OfSaltPlusSHA512OfAppKey = ComputeSHA512Hash(saltPlusSHA512OfAppKey);

            // Step 5: Prefix the 13-digit salt to the result from step 4
            string finalAccessKey = salt + sha512OfSaltPlusSHA512OfAppKey;

            // Final access_key
            return finalAccessKey;
        }
    }

    public class commonClass
    {
        public string createdBy { get; set; }
        public DateTime createdDate { get; set; }
        public string modifiedBy { get; set; }
        public DateTime modifydDate { get; set; }
        public string ipAddress { get; set; }
        public string mcAddress { get; set; }
        public string optMode { get; set; }
        public static bool SendMobileMessage(DataSet ds)
        {

            bool isSend = false;
            try
            {
                if (ds != null)
                {
                    if (ds.Tables.Count > 0)
                    {

                        string strUrl = "http://sms.virtuvian.com/api/sendmsg.php?user=" + ds.Tables[1].Rows[0]["msgUserId"].ToString() + " & pass=" + ds.Tables[1].Rows[0]["msgPassword"].ToString() + "&sender=" + ds.Tables[1].Rows[0]["msgSenderId"].ToString() + "&phone=" + ds.Tables[1].Rows[0]["otpNumber"].ToString() + "&text= " + ds.Tables[0].Rows[0]["msg"].ToString() + "&priority=ndnd&stype=normal";
                        WebRequest request = HttpWebRequest.Create(strUrl);
                        HttpWebResponse response = (HttpWebResponse)request.GetResponse();
                        Stream s = (Stream)response.GetResponseStream();
                        StreamReader readStream = new StreamReader(s);
                        string dataString = readStream.ReadToEnd();
                        response.Close();
                        s.Close();
                        readStream.Close();
                        isSend = true;
                        if (ds.Tables[1].Rows[0]["mobile"] != null)
                        {
                            string strUrl1 = "http://sms.virtuvian.com/api/sendmsg.php?user=" + ds.Tables[1].Rows[0]["msgUserId"].ToString() + " & pass=" + ds.Tables[1].Rows[0]["msgPassword"].ToString() + "&sender=" + ds.Tables[1].Rows[0]["msgSenderId"].ToString() + "&phone=" + ds.Tables[1].Rows[0]["mobile"].ToString() + "&text= " + ds.Tables[0].Rows[0]["msg"].ToString() + "&priority=ndnd&stype=normal";
                            WebRequest request1 = HttpWebRequest.Create(strUrl1);
                            HttpWebResponse response1 = (HttpWebResponse)request1.GetResponse();
                            Stream s1 = (Stream)response1.GetResponseStream();
                            StreamReader readStream1 = new StreamReader(s1);
                            string dataString1 = readStream1.ReadToEnd();
                            response1.Close();
                            s1.Close();
                            readStream1.Close();
                            isSend = true;

                        }


                    }

                }
                return isSend;
            }
            catch (Exception ex)
            {

                string a = ex.Message;

                return isSend;

            }
        }
        public static bool SendMobileMessageGCL(string Mobile, string Message)
        {

            bool isSend = false;
            try
            {

                string strUrl1 = "http://103.16.142.34/api/mt/SendSMS?user=virtuvian&password=sa@2021&senderid=VRTUVN&channel=Trans&DCS=0&flashsms=0&number=" + Mobile + "&text=" + Message + "&route=2";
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

    public sealed class conClass
    {
        private static string _connectString = string.Empty;
        private static conClass conInstance = null;
        private conClass()
        {

        }
        public static string connectString
        {
            get
            {
                if (_connectString == string.Empty)
                {
                    conClass._connectString = @"Data Source=192.168.80.5;Initial Catalog=MLA;User Id=sa; Password =InnovadorInfotech;Integrated Security=false;TrustServerCertificate=True";
                    //conClass._connectString = ConfigurationManager.ConnectionStrings["connectinstring"].ConnectionString;
                    // conClass._connectString = @"Data Source=103.13.115.38\SQLEXPRESS;Integrated Security=false;Initial Catalog=MLA; uid=MLALADS; Password=GramVikas@786";
                    //////////////////conClass._connectString = @"Data Source=192.168.80.5;Initial Catalog=MLA;User Id=sa; Password =InnovadorInfotech;Integrated Security=false;TrustServerCertificate=True";
                    // conClass._connectString = @"Data Source=103.15.81.77;Initial Catalog=MLA;User Id=sa;Password=uS0sbQxKz~cmr02%;Integrated Security=false;TrustServerCertificate=True;Connect Timeout=800;";
                    //conClass._connectString = @"Data Source=DESKTOP-P8O7E51\SQLEXPRESS; Integrated Security=true;Initial Catalog=MLA;"; // User Id=sa; Password=123abc@786";
                }
                return _connectString;
            }
        }
        public static conClass Instance
        {
            get
            {
                if (conInstance == null)
                {
                    conInstance = new conClass();

                }
                return conInstance;
            }
        }
    }
}

//gi27uGK853DLB5 