using System;
using System.Data;
using System.Configuration;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.UI;
using System.Web.UI.HtmlControls;
using System.Web.UI.WebControls;
using System.Web.UI.WebControls.WebParts;
using System.Xml.Linq;
using System.Security.Cryptography;
using System.Net;
using System.IO;
using System.Text;
using System.Text.RegularExpressions;
using System.Net.Mail;
using GramVikas.Models;
using Newtonsoft.Json.Linq;
/// <summary>
/// Summary description for encr_decr
/// </summary>
/// 

public class encr_decr
    {
        public encr_decr()
        {

        }
        string Passphrase = "abcdefgijkmnopqrstwxyzABCDEFGHJKLMNPQRSTWXYZ123456789*$?&!%/@#";

        public string EncryptString(string Message)
        {
            byte[] Results;
            //encode the text
            System.Text.UTF8Encoding UTF8 = new System.Text.UTF8Encoding();

            MD5CryptoServiceProvider HashProvider = new MD5CryptoServiceProvider();
            byte[] TDESKey = HashProvider.ComputeHash(UTF8.GetBytes(Passphrase));


            TripleDESCryptoServiceProvider TDESAlgorithm = new TripleDESCryptoServiceProvider();


            TDESAlgorithm.Key = TDESKey;

            TDESAlgorithm.Mode = CipherMode.ECB;
            TDESAlgorithm.Padding = PaddingMode.PKCS7;


            byte[] DataToEncrypt = UTF8.GetBytes(Message);


            try
            {
                ICryptoTransform Encryptor = TDESAlgorithm.CreateEncryptor();
                Results = Encryptor.TransformFinalBlock(DataToEncrypt, 0, DataToEncrypt.Length);
            }
            finally
            {

                TDESAlgorithm.Clear();
                HashProvider.Clear();
            }


            return Convert.ToBase64String(Results);
        }

        public string DecryptString(string Message)
        {
            byte[] Results;
            System.Text.UTF8Encoding UTF8 = new System.Text.UTF8Encoding();


            MD5CryptoServiceProvider HashProvider = new MD5CryptoServiceProvider();
            byte[] TDESKey = HashProvider.ComputeHash(UTF8.GetBytes(Passphrase));


            TripleDESCryptoServiceProvider TDESAlgorithm = new TripleDESCryptoServiceProvider();


            TDESAlgorithm.Key = TDESKey;
            TDESAlgorithm.Mode = CipherMode.ECB;
            TDESAlgorithm.Padding = PaddingMode.PKCS7;



            byte[] DataToDecrypt = Convert.FromBase64String(Message);


            try
            {
                ICryptoTransform Decryptor = TDESAlgorithm.CreateDecryptor();
                Results = Decryptor.TransformFinalBlock(DataToDecrypt, 0, DataToDecrypt.Length);
            }
            finally
            {

                TDESAlgorithm.Clear();
                HashProvider.Clear();
            }


            return UTF8.GetString(Results);
        }

    

    }


class MyURLShortener
{
    private const string APIkey =
       "AIzaSyCZm9HvMq2NNOE3EPu56gbKFCFCK7qapKvC8";


    public static string MyURLShorten(string Longurl)
    {
        string post = "{\"longUrl\": \"" + Longurl + "\"}";
        string MyshortUrl = Longurl;
        HttpWebRequest Myrequest = (HttpWebRequest)WebRequest.Create("https://www.googleapis.com/urlshortener/v1/url?key=" + APIkey);


        try
        {
            Myrequest.ServicePoint.Expect100Continue = false;
            Myrequest.Method = "POST";
            Myrequest.ContentLength = post.Length;
            Myrequest.ContentType = "application/json";
            Myrequest.Headers.Add("Cache-Control", "no-cache");

            using (Stream requestStream =
               Myrequest.GetRequestStream())
            {
                byte[] postBuffer = Encoding.ASCII.GetBytes(post);
                requestStream.Write(postBuffer, 0,
                   postBuffer.Length);
            }

            using (HttpWebResponse response =
               (HttpWebResponse)Myrequest.GetResponse())
            {
                using (Stream responseStream =
                   response.GetResponseStream())
                {
                    using (StreamReader responseReader = new
                       StreamReader(responseStream))
                    {
                        string json = responseReader.ReadToEnd();
                        MyshortUrl = Regex.Match(json, @"""id"":
                        ?""(?<id>.+)""").Groups["id"].Value;
                    }
                }
            }
        }
        catch (Exception ex)
        {
            System.Diagnostics.Debug.WriteLine(ex.Message);
            System.Diagnostics.Debug.WriteLine(ex.StackTrace);
        }
        return MyshortUrl;
    }
}


