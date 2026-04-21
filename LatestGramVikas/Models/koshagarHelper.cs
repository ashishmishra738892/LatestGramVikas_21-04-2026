using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.IO;
using System.Net;
using System.Net.Http;
using System.Security.Cryptography;
using System.Text;
using System.Web.Configuration;
using System.Web.UI.WebControls.WebParts;


namespace GramVikas.Models
{
   
    public static class koshagarHelper
    {
        public static string GenerateUniqueId()
        {
            // Get the current DateTime in "yyyyMMddHHmmss" format
            string dateTimePart = DateTime.Now.ToString("yyyyMMddHHmmss");

            // Generate a random number with 2 digits
            Random random = new Random();
            string randomPart = random.Next(0, 100).ToString("D2");

            // Combine to create a 16-digit unique ID
            string uniqueId = dateTimePart + randomPart;

            return uniqueId;
        }

        #region GetToken
        public static koshagarLogin GetAuthTokenAsync()
        {
            string app_key = AccessKeyGenerator.GenerateAccessKey(ConfigurationManager.AppSettings["koshagarUserName"]);
            string applicationName = WebConfigurationManager.AppSettings["applicationName"].ToString();

            koshagarLogin auth = new koshagarLogin();
            try
            {
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                var loginUrl = WebConfigurationManager.AppSettings["koshagarURL"].ToString() + "oauth/v1/token";
                var cookieContainer = new CookieContainer();
                using (var handler = new HttpClientHandler() { CookieContainer = cookieContainer })
                using (var client = new HttpClient(handler) { BaseAddress = new Uri(loginUrl) })
                {
                    // Create the request body
                    var requestBody = new
                    {
                        user = applicationName,//WebConfigurationManager.AppSettings["koshagarUserName"].ToString(),
                        access_key = app_key
                    };
                    // Serialize the request body to JSON
                    var jsonBody = Newtonsoft.Json.JsonConvert.SerializeObject(requestBody);
                    var content = new StringContent(jsonBody, Encoding.UTF8, "application/json");
                    // Send the POST request
                    ServicePointManager.ServerCertificateValidationCallback = ((sender, certificate, chain, sslPolicyErrors) => true);
                    HttpResponseMessage response = client.PostAsync(loginUrl, content).Result;
                    // Ensure the request was successful
                    if (response.IsSuccessStatusCode)
                    {

                        var responseAPi = response.Content.ReadAsStringAsync().Result;
                        auth = JsonConvert.DeserializeObject<koshagarLogin>(responseAPi);

                    }
                    else
                    {
                        auth = new koshagarLogin();

                    }

                }
                return auth;
            }
            catch (Exception ex)
            {
                auth = new koshagarLogin();
                auth.DESC = ex.Message.ToString();
                return auth;
            }



        }
        #endregion

        #region benefeciary
        public static BeneficiaryResponse AddBeneficiary(BeneficiaryMaster beneficiaryMaster)
        {
            string app_key = AccessKeyGenerator.GenerateAccessKey(ConfigurationManager.AppSettings["koshagarUserName"]);

            koshagarLogin auth = new koshagarLogin();
            auth = GetAuthTokenAsync();
            BeneficiaryResponse beneficiaryResponse = new BeneficiaryResponse();  
            try
            {
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                var loginUrl = WebConfigurationManager.AppSettings["koshagarURL"].ToString() + "benfile/v1/upld";
                var cookieContainer = new CookieContainer();
                using (var handler = new HttpClientHandler() { CookieContainer = cookieContainer })
                using (var client = new HttpClient(handler) { BaseAddress = new Uri(loginUrl) })
                {
                    // Create the request body
                    
                    // Serialize the request body to JSON
                    var jsonBody = Newtonsoft.Json.JsonConvert.SerializeObject(beneficiaryMaster);
                    var content = new StringContent(jsonBody, Encoding.UTF8, "application/json");
                    client.DefaultRequestHeaders.Add("user", ConfigurationManager.AppSettings["applicationName"]);
                    client.DefaultRequestHeaders.Add("token", auth.TOKEN);
                    // Send the POST request
                    ServicePointManager.ServerCertificateValidationCallback = ((sender, certificate, chain, sslPolicyErrors) => true);
                    HttpResponseMessage response = client.PostAsync(loginUrl, content).Result;
                    // Ensure the request was successful
                    if (response.IsSuccessStatusCode)
                    {

                        var responseAPi = response.Content.ReadAsStringAsync().Result;
                        beneficiaryResponse = JsonConvert.DeserializeObject<BeneficiaryResponse>(responseAPi);
                        beneficiaryResponse.responseAPI = responseAPi;
                        beneficiaryResponse.inputJson = jsonBody;
                    }
                    else
                    {
                        beneficiaryResponse = new BeneficiaryResponse();

                    }

                }
                return beneficiaryResponse;
            }
            catch (Exception ex)
            {
                beneficiaryResponse = new BeneficiaryResponse();
                beneficiaryResponse.DESC = ex.Message.ToString();
                return beneficiaryResponse;
            }



        }

        public static BeneficiaryResponse updateBeneficiary(BeneficiaryUpdateMaster beneficiaryMaster)
        {
            string app_key = AccessKeyGenerator.GenerateAccessKey(ConfigurationManager.AppSettings["koshagarUserName"]);

            koshagarLogin auth = new koshagarLogin();
            auth = GetAuthTokenAsync();
            BeneficiaryResponse beneficiaryResponse = new BeneficiaryResponse();
            try
            {
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                var loginUrl = WebConfigurationManager.AppSettings["koshagarURL"].ToString() + "benupdate/v1/upld";
                var cookieContainer = new CookieContainer();
                using (var handler = new HttpClientHandler() { CookieContainer = cookieContainer })
                using (var client = new HttpClient(handler) { BaseAddress = new Uri(loginUrl) })
                {
                    // Create the request body

                    // Serialize the request body to JSON
                    var jsonBody = Newtonsoft.Json.JsonConvert.SerializeObject(beneficiaryMaster);
                    var content = new StringContent(jsonBody, Encoding.UTF8, "application/json");
                    client.DefaultRequestHeaders.Add("user", ConfigurationManager.AppSettings["applicationName"]);
                    client.DefaultRequestHeaders.Add("token", auth.TOKEN);
                    // Send the POST request
                    ServicePointManager.ServerCertificateValidationCallback = ((sender, certificate, chain, sslPolicyErrors) => true);
                    HttpResponseMessage response = client.PostAsync(loginUrl, content).Result;
                    // Ensure the request was successful
                    if (response.IsSuccessStatusCode)
                    {

                        var responseAPi = response.Content.ReadAsStringAsync().Result;
                        beneficiaryResponse = JsonConvert.DeserializeObject<BeneficiaryResponse>(responseAPi);
                        beneficiaryResponse.responseAPI = responseAPi;
                        beneficiaryResponse.inputJson = jsonBody;
                    }
                    else
                    {
                        beneficiaryResponse = new BeneficiaryResponse();
                        var responseAPi = response.Content.ReadAsStringAsync().Result;
                        beneficiaryResponse = JsonConvert.DeserializeObject<BeneficiaryResponse>(responseAPi);
                        beneficiaryResponse.responseAPI = responseAPi;
                        beneficiaryResponse.inputJson = jsonBody;

                    }

                }
                return beneficiaryResponse;
            }
            catch (Exception ex)
            {
                beneficiaryResponse = new BeneficiaryResponse();
                beneficiaryResponse.DESC = ex.Message.ToString();
                return beneficiaryResponse;
            }



        }
        public static BeneficiaryResponse checkStatusBeneficiary(BeneficiaryMasterForGetStatus beneficiaryMaster)
        {
            string app_key = AccessKeyGenerator.GenerateAccessKey(ConfigurationManager.AppSettings["koshagarUserName"]);

            koshagarLogin auth = new koshagarLogin();
            auth = GetAuthTokenAsync();
            BeneficiaryResponse beneficiaryResponse = new BeneficiaryResponse();
            try
            {
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                var loginUrl = WebConfigurationManager.AppSettings["koshagarURL"].ToString() + "benfile/v1/getStatus";
                var cookieContainer = new CookieContainer();
                using (var handler = new HttpClientHandler() { CookieContainer = cookieContainer })
                using (var client = new HttpClient(handler) { BaseAddress = new Uri(loginUrl) })
                {
                    // Create the request body

                    // Serialize the request body to JSON
                    var jsonBody = Newtonsoft.Json.JsonConvert.SerializeObject(beneficiaryMaster);
                    var content = new StringContent(jsonBody, Encoding.UTF8, "application/json");
                    client.DefaultRequestHeaders.Add("user", ConfigurationManager.AppSettings["applicationName"]);
                    client.DefaultRequestHeaders.Add("token", auth.TOKEN);
                    // Send the POST request
                    ServicePointManager.ServerCertificateValidationCallback = ((sender, certificate, chain, sslPolicyErrors) => true);
                    HttpResponseMessage response = client.PostAsync(loginUrl, content).Result;
                    // Ensure the request was successful
                    if (response.IsSuccessStatusCode)
                    {

                        var responseAPi = response.Content.ReadAsStringAsync().Result;
                        beneficiaryResponse = JsonConvert.DeserializeObject<BeneficiaryResponse>(responseAPi);
                        beneficiaryResponse.responseAPI = responseAPi;
                        beneficiaryResponse.inputJson = jsonBody;

                    }
                    else
                    {
                        beneficiaryResponse = new BeneficiaryResponse();

                    }

                }
                return beneficiaryResponse;
            }
            catch (Exception ex)
            {
                beneficiaryResponse = new BeneficiaryResponse();
                beneficiaryResponse.DESC = ex.Message.ToString();
                return beneficiaryResponse;
            }



        }

        public static ResponseModel BeneficiaryResponseDownload(BeneficiaryMasterForGetStatus beneficiaryMaster)
        {
            string app_key = AccessKeyGenerator.GenerateAccessKey(ConfigurationManager.AppSettings["koshagarUserName"]);

            koshagarLogin auth = new koshagarLogin();
            auth = GetAuthTokenAsync();
            ResponseModel beneficiaryResponse = new ResponseModel();
            try
            {
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                var loginUrl = WebConfigurationManager.AppSettings["koshagarURL"].ToString() + "benfile/v1/dwnld";
                var cookieContainer = new CookieContainer();
                using (var handler = new HttpClientHandler() { CookieContainer = cookieContainer })
                using (var client = new HttpClient(handler) { BaseAddress = new Uri(loginUrl) })
                {
                    // Create the request body

                    // Serialize the request body to JSON
                    var jsonBody = Newtonsoft.Json.JsonConvert.SerializeObject(beneficiaryMaster);
                    var content = new StringContent(jsonBody, Encoding.UTF8, "application/json");
                    client.DefaultRequestHeaders.Add("user", ConfigurationManager.AppSettings["applicationName"]);
                    client.DefaultRequestHeaders.Add("token", auth.TOKEN);
                    // Send the POST request
                    ServicePointManager.ServerCertificateValidationCallback = ((sender, certificate, chain, sslPolicyErrors) => true);
                    HttpResponseMessage response = client.PostAsync(loginUrl, content).Result;
                    // Ensure the request was successful
                    if (response.IsSuccessStatusCode)
                    {

                        var responseAPi = response.Content.ReadAsStringAsync().Result;
                        beneficiaryResponse.responseAPI = responseAPi;
                        beneficiaryResponse.inputJson = jsonBody;
                        var intermediaryModel = JsonConvert.DeserializeObject<IntermediaryResponseModel>(responseAPi);

                        // Step 2: Manually deserialize the RESFILE and DESC strings into their respective lists

                        if(intermediaryModel.RESFILE != null)
                        beneficiaryResponse.RESFILE = JsonConvert.DeserializeObject<List<ResFileItem>>(intermediaryModel.RESFILE);
                        
                        beneficiaryResponse.RESPONSE = intermediaryModel.RESPONSE;
                        if(intermediaryModel.DESC!=null)
                        { 
                        beneficiaryResponse.DESC = JsonConvert.DeserializeObject<List<DescItem>>(intermediaryModel.DESC);
                        }
                        



                    }
                    else
                    {
                        beneficiaryResponse = new ResponseModel();

                    }

                }
                return beneficiaryResponse;
            }
            catch (Exception ex)
            {
                beneficiaryResponse = new ResponseModel();
                DescItem item= new DescItem();
                item.errDesc = ex.Message;
                beneficiaryResponse.DESC = new List<DescItem>();
                beneficiaryResponse.DESC.Add(item);
                return beneficiaryResponse;
            }



        }

        #endregion

        #region Bill
        public static BeneficiaryResponse uploadBill(BillRequestModel billRequestModel)
        {
            string app_key = AccessKeyGenerator.GenerateAccessKey(ConfigurationManager.AppSettings["koshagarUserName"]);

            koshagarLogin auth = new koshagarLogin();
            auth = GetAuthTokenAsync();
            BeneficiaryResponse beneficiaryResponse = new BeneficiaryResponse();
            try
            {
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                var loginUrl = WebConfigurationManager.AppSettings["koshagarURL"].ToString() + "plaBill/v1/upld";
                var cookieContainer = new CookieContainer();
                using (var handler = new HttpClientHandler() { CookieContainer = cookieContainer })
                using (var client = new HttpClient(handler) { BaseAddress = new Uri(loginUrl) })
                {
                    // Create the request body

                    // Serialize the request body to JSON
                    var jsonBody = Newtonsoft.Json.JsonConvert.SerializeObject(billRequestModel);
                    var content = new StringContent(jsonBody, Encoding.UTF8, "application/json");
                    client.DefaultRequestHeaders.Add("user", ConfigurationManager.AppSettings["applicationName"]);
                    client.DefaultRequestHeaders.Add("token", auth.TOKEN);
                    // Send the POST request
                    ServicePointManager.ServerCertificateValidationCallback = ((sender, certificate, chain, sslPolicyErrors) => true);
                    HttpResponseMessage response = client.PostAsync(loginUrl, content).Result;
                    // Ensure the request was successful
                    if (response.IsSuccessStatusCode)
                    {

                        var responseAPi = response.Content.ReadAsStringAsync().Result;
                        beneficiaryResponse = JsonConvert.DeserializeObject<BeneficiaryResponse>(responseAPi);
                        beneficiaryResponse.responseAPI = responseAPi;
                        beneficiaryResponse.inputJson = jsonBody;
                    }
                    else
                    {
                        var responseAPi = response.Content.ReadAsStringAsync().Result;
                        beneficiaryResponse = JsonConvert.DeserializeObject<BeneficiaryResponse>(responseAPi);
                        beneficiaryResponse.responseAPI = responseAPi;
                        beneficiaryResponse.inputJson = jsonBody;

                    }

                }
                return beneficiaryResponse;
            }
            catch (Exception ex)
            {
                beneficiaryResponse = new BeneficiaryResponse();
                beneficiaryResponse.DESC = ex.Message.ToString();
                return beneficiaryResponse;
            }
        }

        public static BeneficiaryResponse checkBillStatus(BeneficiaryMasterForGetStatus beneficiaryMaster)
        {
            string app_key = AccessKeyGenerator.GenerateAccessKey(ConfigurationManager.AppSettings["koshagarUserName"]);

            koshagarLogin auth = new koshagarLogin();
            auth = GetAuthTokenAsync();
            BeneficiaryResponse beneficiaryResponse = new BeneficiaryResponse();
            try
            {
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                var loginUrl = WebConfigurationManager.AppSettings["koshagarURL"].ToString() + "plaBill/v1/getStatus";
                var cookieContainer = new CookieContainer();
                using (var handler = new HttpClientHandler() { CookieContainer = cookieContainer })
                using (var client = new HttpClient(handler) { BaseAddress = new Uri(loginUrl) })
                {
                    // Create the request body

                    // Serialize the request body to JSON
                    var jsonBody = Newtonsoft.Json.JsonConvert.SerializeObject(beneficiaryMaster);
                    var content = new StringContent(jsonBody, Encoding.UTF8, "application/json");
                    client.DefaultRequestHeaders.Add("user", ConfigurationManager.AppSettings["applicationName"]);
                    client.DefaultRequestHeaders.Add("token", auth.TOKEN);
                    // Send the POST request
                    ServicePointManager.ServerCertificateValidationCallback = ((sender, certificate, chain, sslPolicyErrors) => true);
                    HttpResponseMessage response = client.PostAsync(loginUrl, content).Result;
                    // Ensure the request was successful
                    if (response.IsSuccessStatusCode)
                    {

                        var responseAPi = response.Content.ReadAsStringAsync().Result;
                        beneficiaryResponse = JsonConvert.DeserializeObject<BeneficiaryResponse>(responseAPi);
                        beneficiaryResponse.responseAPI = responseAPi;
                        beneficiaryResponse.inputJson = jsonBody;
                    }
                    else
                    {
                        beneficiaryResponse = new BeneficiaryResponse();

                    }

                }
                return beneficiaryResponse;
            }
            catch (Exception ex)
            {
                beneficiaryResponse = new BeneficiaryResponse();
                beneficiaryResponse.DESC = ex.Message.ToString();
                return beneficiaryResponse;
            }



        }
        public static billResponse checkBillResponse(BeneficiaryMasterForGetStatus beneficiaryMaster)
        {
            string app_key = AccessKeyGenerator.GenerateAccessKey(ConfigurationManager.AppSettings["koshagarUserName"]);

            koshagarLogin auth = new koshagarLogin();
            auth = GetAuthTokenAsync();
            billResponse billResponse = new billResponse();
            try
            {
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                var loginUrl = WebConfigurationManager.AppSettings["koshagarURL"].ToString() + "plaBill/v1/dwnld ";
                var cookieContainer = new CookieContainer();
                using (var handler = new HttpClientHandler() { CookieContainer = cookieContainer })
                using (var client = new HttpClient(handler) { BaseAddress = new Uri(loginUrl) })
                {
                    // Create the request body

                    // Serialize the request body to JSON
                    var jsonBody = Newtonsoft.Json.JsonConvert.SerializeObject(beneficiaryMaster);
                    var content = new StringContent(jsonBody, Encoding.UTF8, "application/json");
                    client.DefaultRequestHeaders.Add("user", ConfigurationManager.AppSettings["applicationName"]);
                    client.DefaultRequestHeaders.Add("token", auth.TOKEN);
                    // Send the POST request
                    ServicePointManager.ServerCertificateValidationCallback = ((sender, certificate, chain, sslPolicyErrors) => true);
                    HttpResponseMessage response = client.PostAsync(loginUrl, content).Result;
                    // Ensure the request was successful
                    if (response.IsSuccessStatusCode)
                    {

                        var responseAPi = response.Content.ReadAsStringAsync().Result;
                        billResponse.responseAPI = responseAPi;
                        billResponse.inputJson = jsonBody;
                        var intermediaryModel = JsonConvert.DeserializeObject<IntermediaryResponseModel>(responseAPi);

                        // Step 2: Manually deserialize the RESFILE and DESC strings into their respective lists

                        if (intermediaryModel.RESFILE != null)
                        {
                            var resFile = JsonConvert.DeserializeObject<RESFILE>(intermediaryModel.RESFILE);
                            RESFILE resFileobj = new RESFILE();
                            resFileobj.response = resFile.response;
                            resFileobj.billId = resFile.billId;

                            //if (resFile.cause != null)
                            //{
                            //    var cause = JsonConvert.DeserializeObject<Intermediatrycause>(resFile.cause);
                            //    cause cause1 = new cause();
                            //    cause1.errCode = cause.errCode;
                            //    cause1.errDesc = cause.errDesc;
                            //    resFileobj.cause = new List<cause>();
                            //    resFileobj.cause.Add(cause1);

                            //}
                            //if(resFile.benDataResponse!=null)
                            //{
                            //    var ben =JsonConvert.DeserializeObject<IntermediaterybenDataResponse>(resFile.benDataResponse);

                            //}
                            //if(resFile.deductionDataResponse!= null)
                            //{
                            //    resFileobj.deductionDataResponse = resFile.deductionDataResponse;

                            //}
                            if (billResponse.RESFILE == null)
                            {
                                billResponse.RESFILE = new List<RESFILE>(); // Initialize the list
                            }
                            billResponse.RESFILE.Add(resFileobj);

                        }
                        billResponse.RESPONSE = intermediaryModel.RESPONSE;

                        if (billResponse.DESC != null)
                        {
                            billResponse.DESC = JsonConvert.DeserializeObject<List<DescItem>>(intermediaryModel.DESC);
                        }
                        billResponse.responseAPI = responseAPi;
                    }
                    else
                    {
                        billResponse = new billResponse();

                    }

                }
                return billResponse;
            }
            catch (Exception ex)
            {
                billResponse = new billResponse();
                billResponse.responseAPI = ex.Message.ToString();
                return billResponse;
            }



        }
        public static tokenResponse checkBillToken(tokenRequest beneficiaryMaster)
        {
            string app_key = AccessKeyGenerator.GenerateAccessKey(ConfigurationManager.AppSettings["koshagarUserName"]);

            koshagarLogin auth = new koshagarLogin();
            auth = GetAuthTokenAsync();
            tokenResponse billResponse = new tokenResponse();
            try
            {
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                var loginUrl = WebConfigurationManager.AppSettings["koshagarURL"].ToString() + "payDet/v1/getToken";
                var cookieContainer = new CookieContainer();
                using (var handler = new HttpClientHandler() { CookieContainer = cookieContainer })
                using (var client = new HttpClient(handler) { BaseAddress = new Uri(loginUrl) })
                {
                    // Create the request body

                    // Serialize the request body to JSON
                    var jsonBody = Newtonsoft.Json.JsonConvert.SerializeObject(beneficiaryMaster);
                    var content = new StringContent(jsonBody, Encoding.UTF8, "application/json");
                    client.DefaultRequestHeaders.Add("user", ConfigurationManager.AppSettings["applicationName"]);
                    client.DefaultRequestHeaders.Add("token", auth.TOKEN);
                    // Send the POST request
                    ServicePointManager.ServerCertificateValidationCallback = ((sender, certificate, chain, sslPolicyErrors) => true);
                    HttpResponseMessage response = client.PostAsync(loginUrl, content).Result;
                    // Ensure the request was successful
                    if (response.IsSuccessStatusCode)
                    {

                        var responseAPi = response.Content.ReadAsStringAsync().Result;
                        billResponse.responseAPI = responseAPi;
                        billResponse.inputJson = jsonBody;
                        var tokenResponse = JsonConvert.DeserializeObject<tokenResponse>(responseAPi);

                        // Step 2: Manually deserialize the RESFILE and DESC strings into their respective lists
                        if(tokenResponse!=null)
                        {
                            billResponse.TOKEN = tokenResponse.TOKEN;
                            billResponse.RESPONSE = tokenResponse.RESPONSE;
                        }
                       
                        
                    }
                    else
                    {
                        billResponse = new tokenResponse();

                    }

                }
                return billResponse;
            }
            catch (Exception ex)
            {
                billResponse = new tokenResponse();
                billResponse.responseAPI = ex.Message.ToString();
                return billResponse;
            }



        }

        public static paymentResponse confirmBillTransaction(paymentRequest beneficiaryMaster)
        {
            string app_key = AccessKeyGenerator.GenerateAccessKey(ConfigurationManager.AppSettings["koshagarUserName"]);
            var jsonBody = Newtonsoft.Json.JsonConvert.SerializeObject(beneficiaryMaster);
            koshagarLogin auth = new koshagarLogin();
            auth = GetAuthTokenAsync();
            paymentResponse billResponse = new paymentResponse();
            billResponse.inputJson = jsonBody;
            try
            {
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                var loginUrl = WebConfigurationManager.AppSettings["koshagarURL"].ToString() + "payDet/v1/getDetailsByToken";
                var cookieContainer = new CookieContainer();
                using (var handler = new HttpClientHandler() { CookieContainer = cookieContainer })
                using (var client = new HttpClient(handler) { BaseAddress = new Uri(loginUrl) })
                {
                    // Create the request body

                    // Serialize the request body to JSON
                   
                    var content = new StringContent(jsonBody, Encoding.UTF8, "application/json");
                    client.DefaultRequestHeaders.Add("user", ConfigurationManager.AppSettings["applicationName"]);
                    client.DefaultRequestHeaders.Add("token", auth.TOKEN);
                    // Send the POST request
                    ServicePointManager.ServerCertificateValidationCallback = ((sender, certificate, chain, sslPolicyErrors) => true);
                    HttpResponseMessage response = client.PostAsync(loginUrl, content).Result;
                    // Ensure the request was successful
                    if (response.IsSuccessStatusCode)
                    {
                        var responseAPi = response.Content.ReadAsStringAsync().Result;
                        billResponse.responseAPI = responseAPi;
                       
                        var paymentResponse = JsonConvert.DeserializeObject<paymentResponse>(responseAPi);
                        // Step 2: Manually deserialize the RESFILE and DESC strings into their respective lists
                        if (paymentResponse != null)
                        {
                            billResponse.PAYDET = paymentResponse.PAYDET;
                            billResponse.RESPONSE = paymentResponse.RESPONSE;
                            billResponse.DESC = paymentResponse.DESC;
                            if(paymentResponse.PAYDET!=null)
                            {
                                billResponse.paydt = JsonConvert.DeserializeObject<List<PAYDET>>(billResponse.PAYDET);
                                
                            }
                        }


                    }
                    else
                    {
                        billResponse = new paymentResponse();
                        
                    }

                }
                return billResponse;
            }
            catch (Exception ex)
            {
                billResponse = new paymentResponse();
                billResponse.responseAPI = ex.Message.ToString();
                return billResponse;
            }



        }

        #endregion

        #region Return Bill
        public static BeneficiaryResponse uploadReturnBill(RetrunBillRequestModel billRequestModel)
        {
            string app_key = AccessKeyGenerator.GenerateAccessKey(ConfigurationManager.AppSettings["koshagarUserName"]);

            koshagarLogin auth = new koshagarLogin();
            auth = GetAuthTokenAsync();
            BeneficiaryResponse beneficiaryResponse = new BeneficiaryResponse();
            try
            {
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                var loginUrl = WebConfigurationManager.AppSettings["koshagarURL"].ToString() + "opaybill/v1/upld";
                var cookieContainer = new CookieContainer();
                using (var handler = new HttpClientHandler() { CookieContainer = cookieContainer })
                using (var client = new HttpClient(handler) { BaseAddress = new Uri(loginUrl) })
                {
                    // Create the request body

                    // Serialize the request body to JSON
                    var jsonBody = Newtonsoft.Json.JsonConvert.SerializeObject(billRequestModel);
                    var content = new StringContent(jsonBody, Encoding.UTF8, "application/json");
                    client.DefaultRequestHeaders.Add("user", ConfigurationManager.AppSettings["applicationName"]);
                    client.DefaultRequestHeaders.Add("token", auth.TOKEN);
                    // Send the POST request
                    ServicePointManager.ServerCertificateValidationCallback = ((sender, certificate, chain, sslPolicyErrors) => true);
                    HttpResponseMessage response = client.PostAsync(loginUrl, content).Result;
                    // Ensure the request was successful
                    if (response.IsSuccessStatusCode)
                    {

                        var responseAPi = response.Content.ReadAsStringAsync().Result;
                        beneficiaryResponse = JsonConvert.DeserializeObject<BeneficiaryResponse>(responseAPi);
                        beneficiaryResponse.responseAPI = responseAPi;
                        beneficiaryResponse.inputJson = jsonBody;
                    }
                    else
                    {
                        var responseAPi = response.Content.ReadAsStringAsync().Result;
                        beneficiaryResponse = JsonConvert.DeserializeObject<BeneficiaryResponse>(responseAPi);
                        beneficiaryResponse.responseAPI = responseAPi;
                        beneficiaryResponse.inputJson = jsonBody;

                    }

                }
                return beneficiaryResponse;
            }
            catch (Exception ex)
            {
                beneficiaryResponse = new BeneficiaryResponse();
                beneficiaryResponse.DESC = ex.Message.ToString();
                return beneficiaryResponse;
            }
        }

        public static BeneficiaryResponse checkReturnBillStatus(BeneficiaryMasterForGetStatus beneficiaryMaster)
        {
            string app_key = AccessKeyGenerator.GenerateAccessKey(ConfigurationManager.AppSettings["koshagarUserName"]);

            koshagarLogin auth = new koshagarLogin();
            auth = GetAuthTokenAsync();
            BeneficiaryResponse beneficiaryResponse = new BeneficiaryResponse();
            try
            {
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                var loginUrl = WebConfigurationManager.AppSettings["koshagarURL"].ToString() + "plaBill/v1/getStatus";
                var cookieContainer = new CookieContainer();
                using (var handler = new HttpClientHandler() { CookieContainer = cookieContainer })
                using (var client = new HttpClient(handler) { BaseAddress = new Uri(loginUrl) })
                {
                    // Create the request body

                    // Serialize the request body to JSON
                    var jsonBody = Newtonsoft.Json.JsonConvert.SerializeObject(beneficiaryMaster);
                    var content = new StringContent(jsonBody, Encoding.UTF8, "application/json");
                    client.DefaultRequestHeaders.Add("user", ConfigurationManager.AppSettings["applicationName"]);
                    client.DefaultRequestHeaders.Add("token", auth.TOKEN);
                    // Send the POST request
                    ServicePointManager.ServerCertificateValidationCallback = ((sender, certificate, chain, sslPolicyErrors) => true);
                    HttpResponseMessage response = client.PostAsync(loginUrl, content).Result;
                    // Ensure the request was successful
                    if (response.IsSuccessStatusCode)
                    {

                        var responseAPi = response.Content.ReadAsStringAsync().Result;
                        beneficiaryResponse = JsonConvert.DeserializeObject<BeneficiaryResponse>(responseAPi);
                        beneficiaryResponse.responseAPI = responseAPi;
                        beneficiaryResponse.inputJson = jsonBody;
                    }
                    else
                    {
                        beneficiaryResponse = new BeneficiaryResponse();

                    }

                }
                return beneficiaryResponse;
            }
            catch (Exception ex)
            {
                beneficiaryResponse = new BeneficiaryResponse();
                beneficiaryResponse.DESC = ex.Message.ToString();
                return beneficiaryResponse;
            }



        }
        public static billResponse checkReturnBillResponse(BeneficiaryMasterForGetStatus beneficiaryMaster)
        {
            string app_key = AccessKeyGenerator.GenerateAccessKey(ConfigurationManager.AppSettings["koshagarUserName"]);

            koshagarLogin auth = new koshagarLogin();
            auth = GetAuthTokenAsync();
            billResponse billResponse = new billResponse();
            try
            {
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                var loginUrl = WebConfigurationManager.AppSettings["koshagarURL"].ToString() + "plaBill/v1/dwnld ";
                var cookieContainer = new CookieContainer();
                using (var handler = new HttpClientHandler() { CookieContainer = cookieContainer })
                using (var client = new HttpClient(handler) { BaseAddress = new Uri(loginUrl) })
                {
                    // Create the request body

                    // Serialize the request body to JSON
                    var jsonBody = Newtonsoft.Json.JsonConvert.SerializeObject(beneficiaryMaster);
                    var content = new StringContent(jsonBody, Encoding.UTF8, "application/json");
                    client.DefaultRequestHeaders.Add("user", ConfigurationManager.AppSettings["applicationName"]);
                    client.DefaultRequestHeaders.Add("token", auth.TOKEN);
                    // Send the POST request
                    ServicePointManager.ServerCertificateValidationCallback = ((sender, certificate, chain, sslPolicyErrors) => true);
                    HttpResponseMessage response = client.PostAsync(loginUrl, content).Result;
                    // Ensure the request was successful
                    if (response.IsSuccessStatusCode)
                    {

                        var responseAPi = response.Content.ReadAsStringAsync().Result;
                        billResponse.responseAPI = responseAPi;
                        billResponse.inputJson = jsonBody;
                        var intermediaryModel = JsonConvert.DeserializeObject<IntermediaryResponseModel>(responseAPi);

                        // Step 2: Manually deserialize the RESFILE and DESC strings into their respective lists

                        if (intermediaryModel.RESFILE != null)
                        {
                            var resFile = JsonConvert.DeserializeObject<RESFILE>(intermediaryModel.RESFILE);
                            RESFILE resFileobj = new RESFILE();
                            resFileobj.response = resFile.response;
                            resFileobj.billId = resFile.billId;

                            //if (resFile.cause != null)
                            //{
                            //    var cause = JsonConvert.DeserializeObject<Intermediatrycause>(resFile.cause);
                            //    cause cause1 = new cause();
                            //    cause1.errCode = cause.errCode;
                            //    cause1.errDesc = cause.errDesc;
                            //    resFileobj.cause = new List<cause>();
                            //    resFileobj.cause.Add(cause1);

                            //}
                            //if(resFile.benDataResponse!=null)
                            //{
                            //    var ben =JsonConvert.DeserializeObject<IntermediaterybenDataResponse>(resFile.benDataResponse);

                            //}
                            //if(resFile.deductionDataResponse!= null)
                            //{
                            //    resFileobj.deductionDataResponse = resFile.deductionDataResponse;

                            //}
                            if (billResponse.RESFILE == null)
                            {
                                billResponse.RESFILE = new List<RESFILE>(); // Initialize the list
                            }
                            billResponse.RESFILE.Add(resFileobj);

                        }
                        billResponse.RESPONSE = intermediaryModel.RESPONSE;

                        if (billResponse.DESC != null)
                        {
                            billResponse.DESC = JsonConvert.DeserializeObject<List<DescItem>>(intermediaryModel.DESC);
                        }
                        billResponse.responseAPI = responseAPi;
                    }
                    else
                    {
                        billResponse = new billResponse();

                    }

                }
                return billResponse;
            }
            catch (Exception ex)
            {
                billResponse = new billResponse();
                billResponse.responseAPI = ex.Message.ToString();
                return billResponse;
            }



        }
        public static tokenResponse checkReturnBillBatchId(tokenRequest beneficiaryMaster)
        {
            string app_key = AccessKeyGenerator.GenerateAccessKey(ConfigurationManager.AppSettings["koshagarUserName"]);

            koshagarLogin auth = new koshagarLogin();
            auth = GetAuthTokenAsync();
            tokenResponse billResponse = new tokenResponse();
            try
            {
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                var loginUrl = WebConfigurationManager.AppSettings["koshagarURL"].ToString() + "payDet/v1/getToken";
                var cookieContainer = new CookieContainer();
                using (var handler = new HttpClientHandler() { CookieContainer = cookieContainer })
                using (var client = new HttpClient(handler) { BaseAddress = new Uri(loginUrl) })
                {
                    // Create the request body

                    // Serialize the request body to JSON
                    var jsonBody = Newtonsoft.Json.JsonConvert.SerializeObject(beneficiaryMaster);
                    var content = new StringContent(jsonBody, Encoding.UTF8, "application/json");
                    client.DefaultRequestHeaders.Add("user", ConfigurationManager.AppSettings["applicationName"]);
                    client.DefaultRequestHeaders.Add("token", auth.TOKEN);
                    // Send the POST request
                    ServicePointManager.ServerCertificateValidationCallback = ((sender, certificate, chain, sslPolicyErrors) => true);
                    HttpResponseMessage response = client.PostAsync(loginUrl, content).Result;
                    // Ensure the request was successful
                    if (response.IsSuccessStatusCode)
                    {

                        var responseAPi = response.Content.ReadAsStringAsync().Result;
                        billResponse.responseAPI = responseAPi;
                        billResponse.inputJson = jsonBody;
                        var tokenResponse = JsonConvert.DeserializeObject<tokenResponse>(responseAPi);

                        // Step 2: Manually deserialize the RESFILE and DESC strings into their respective lists
                        if (tokenResponse != null)
                        {
                            billResponse.TOKEN = tokenResponse.TOKEN;
                            billResponse.RESPONSE = tokenResponse.RESPONSE;
                        }


                    }
                    else
                    {
                        billResponse = new tokenResponse();

                    }

                }
                return billResponse;
            }
            catch (Exception ex)
            {
                billResponse = new tokenResponse();
                billResponse.responseAPI = ex.Message.ToString();
                return billResponse;
            }



        }

       
        #endregion

    }
    public class koshagarLogin
    {
        public koshagarLogin() { }
        public string user {get; set;}
        public string access_key { get; set;}
        public string RES { get; set;}
        public string TOKEN { get; set;}
        public string DESC { get; set; }
        public string BATCHID { get; set;}
        public string RESPONSE { get; set; }
        

    }
    public class BeneficiaryData
    {
        public string benfId { get; set; }       // Beneficiary Id: Mandatory
        public string benfAmt { get; set; }      // Beneficiary Amount: Mandatory
        public string benfAcct { get; set; }     // Beneficiary Account No: Mandatory
        public string benfIfsc { get; set; }     // Beneficiary IFSC Code: Mandatory
    }

    public class DeductionData
    {
        public string transferTo { get; set; }   // Transfer To: Mandatory
        public string masterDetail { get; set; } // Master Detail: Mandatory
        public string headCode { get; set; }     // Head Code: Mandatory
        public string dedAmt { get; set; }       // Deduction Amount: Mandatory
    }

    public class BillRequestModel
    {
        public string ddoCode { get; set; }          // DDO Code: Mandatory
        public string treaCode { get; set; }         // Treasury Code: Mandatory
        public string grossAmt { get; set; }         // Gross Amount: Mandatory
        public string dedTotal { get; set; }         // Total Deduction: Mandatory
        public string remark { get; set; }      // Mandatory for Return Bill, otherwise null
        public string schemeCode { get; set; }       // Mandatory length is 3
        public string requestId { get; set; }        // Request Id: Mandatory

        public List<BeneficiaryData> benData { get; set; } // List of Beneficiary Data
        public List<DeductionData> deductionData { get; set; } // List of Deduction Data
    }
    public class RetrunBillRequestModel
    {
        public string pmtType { get; set; }
        public string billType { get; set; }
        public string treaCode { get; set; }         // Treasury Code: Mandatory
        public string ddoCode { get; set; }          // DDO Code: Mandatory
        public string votedChargeType { get; set; }
        public string grantNo { get; set; }
        public string headCode { get; set; }
        public string sourceCode { get; set; }
        public string sectorCode { get; set; }
        public string billCat { get; set; }
        public string advContBill { get; set; }
        public string objectCode { get; set; }
        public string grossAmt { get; set; }         // Gross Amount: Mandatory
        public string dedTotal { get; set; }         // Total Deduction: Mandatory
        public string remark { get; set; }      // Mandatory for Return Bill, otherwise null
        //public string schemeCode { get; set; }       // Mandatory length is 3
        public string requestId { get; set; }        // Request Id: Mandatory

        public List<BeneficiaryData> benData { get; set; } // List of Beneficiary Data
        public List<DeductionData> deductionData { get; set; } // List of Deduction Data
    }


    public class BeneficiaryModal
    {
        public string benfName { get; set; }          // Beneficiary Name: Mandatory
        public string benfAccNo { get; set; }         // Beneficiary Account No: Mandatory
        public string ifsc { get; set; }              // IFSC Code: Mandatory
        public string addr1 { get; set; }             // Address1: Mandatory
        public string addr2 { get; set; }             // Address2: Optional
        public string addr3 { get; set; }             // Address3: Optional
        public string mobile { get; set; }            // Mobile No: Optional
        public string email { get; set; }             // Email: Optional
        public string deptBenfId { get; set; }        // Department Beneficiary Id: Mandatory
        public string benType { get; set; }           // Beneficiary Type: Mandatory
    }
    public class BeneficiaryUpdateModal
    {
        public string benId { get; set; }
        public string benfName { get; set; }          // Beneficiary Name: Mandatory
        public string mobile { get; set; }         // Mobile No: Optional
        public string benfAccNo { get; set; }// Beneficiary Account No: Mandatory
        public string ifsc { get; set; } // IFSC Code: Mandatory
        public string addr1 { get; set; }             // Address1: Mandatory
        public string addr2 { get; set; }             // Address2: Optional
        public string addr3 { get; set; }             // Address3: Optional                  
        public string email { get; set; }             // Email: Optional
        public string updateFlag { get; set; }        // I for Inactive , A for Active and U for Update Data
              
    }

    public class BeneficiaryMasterForGetStatus
    {
          // List of Beneficiaries
        public string batchId { get; set; }
        public string ddoCode { get; set; }               // DDO Code: Mandatory
        public string treaCode { get; set; }              // Treasury Code: Mandatory
       
    }

    public class BeneficiaryMaster
    {
        public List<BeneficiaryModal> benMast { get; set; }    // List of Beneficiaries
        
        public string ddoCode { get; set; }               // DDO Code: Mandatory
        public string treaCode { get; set; }              // Treasury Code: Mandatory
        public string requestId { get; set; }             // Request Id: Mandatory, must be of 16 digits and unique for each request
        public string verFlag { get; set; }               // Mandatory “Y” if bank account verified from RBI, “N” otherwise
    }
    public class BeneficiaryUpdateMaster
    {
        public List<BeneficiaryUpdateModal> benUpdates { get; set; }    // List of Beneficiaries

        public string ddoCode { get; set; }               // DDO Code: Mandatory
        public string treaCode { get; set; }              // Treasury Code: Mandatory
        public string requestId { get; set; }             // Request Id: Mandatory, must be of 16 digits and unique for each request
                     // Mandatory “Y” if bank account verified from RBI, “N” otherwise
    }
    public class BeneficiaryResponse
    {
        public string DESC { get; set; }
        public string BATCHID { get; set; }
        public string RESPONSE { get; set; }
        public string STATUS { get; set; }
        public string responseAPI { get; set; }
        public string inputJson { get; set; }
    }
    public class BeneficiaryGetStatus
    {
        public string requestId { get; set; }
        public string batchId { get; set; }
        public string ddoCode { get; set; }
        public string treaCode { get; set; }
    }
    public class ResFileItem
    {
        public int srNo { get; set; }               // Serial Number
        public string batchId { get; set; }         // Batch ID
        public string benfId { get; set; }          // Beneficiary ID generated by DDO Portal, null if beneficiary creation fails
        public string benfName { get; set; }        // Beneficiary Name
        public string benfAccNo { get; set; }       // Beneficiary Account Number
        public string ifsc { get; set; }            // IFSC Code
        public string deptBenfId { get; set; }      // Department Beneficiary ID
        public string benfname_bank { get; set; }   // Beneficiary Name as reported by Bank, optional
        public string result { get; set; }          // Result
        public string cause { get; set; }           // Cause
    }

    public class DescItem
    {
        public string errCode { get; set; }         // Error Code
        public string errDesc { get; set; }         // Error Description
    }

    public class cause
    {
        public string errCode { get; set; }         // Error Code
        public string errDesc { get; set; }         // Error Description
    }
    public class Intermediatrycause
    {
        public string errCode { get; set; }         // Error Code
        public string errDesc { get; set; }         // Error Description
    }

    public class IntermediaryResponseModel
    {
        public string RESFILE { get; set; } // Temporarily treat as string
        public string RESPONSE { get; set; }
        public string DESC { get; set; } // Temporarily treat as string
    }
    public class ResponseModel
    {
        public List<ResFileItem> RESFILE { get; set; }   // List of ResFile Items
        public string RESPONSE { get; set; }             // Response string
        public List<DescItem> DESC { get; set; }         // List of Description Items
        public string responseAPI { get; set; }
        public string inputJson { get; set; }
    }
    public class IntermediaterybenDataResponse
    {
        public string benfId { get; set; }
        public string cause { get; set; }


    }
    public class benDataResponse
    {
        public string benfId { get; set; }
        public List<cause> cause { get; set; }


    }
    public class IntermediatryRESFILE
    {
        public string response { get; set; }
        public string cause { get; set; }
        public string billId { get; set; }
        public string benDataResponse { get; set; }
        public string deductionDataResponse { get; set; }
    }
    public class RESFILE
    {
        public string response { get; set; }
        public string cause { get; set; }
        public string billId { get; set; }
        public List<benDataResponse> benDataResponse { get; set; }
        public List<deductionDataResponse> deductionDataResponse { get; set; }
    }

    public class deductionDataResponse
    {
        public string transferTo { get; set; }
        public string masterDetail { get; set; }
        public string headCode { get; set; }
        public string dedAmt { get; set; }
        public List<cause> cause { get; set; }
    }
    public class billResponse
    {
        public List<RESFILE> RESFILE { get; set; }
        public string RESPONSE { get; set; }
        public string responseAPI { get; set; }
        public string inputJson { get; set; }
        public List<DescItem> DESC { get; set; }
    }
    public class tokenRequest
    {
        public string ddoCode { get; set; }
        public string treaCode { get; set; }
        public string billId { get; set; }
        public string finYr { get; set; }
    }
    public class tokenResponse
    {
        public string RESPONSE { get; set; }
        public string TOKEN { get; set; }
        public string DESC { get; set; }
        public string responseAPI { get; set; }
        public string inputJson { get; set; }
    }
    public class paymentRequest
    {
        public string ddoCode { get; set; }
        public string treaCode { get; set; }
        public string tokenNo { get; set; }
        public string finYr { get; set; }
    }
    public class PAYDET
    {
        public string billId { get; set; }
        public string benId { get; set; }
        public string name { get; set; }
        public string account { get; set; }
        public string ifsc { get; set; }
        public string utrNo { get; set; }
        public string status1 { get; set; }
        public string paymentDt { get; set; }
        public string creditAmt { get; set; }
        public string status2 { get; set; }
        public string remark { get; set; }

    }

    public class paymentResponse
    {
        public List<PAYDET> paydt { get; set; }
        public string PAYDET { get; set; }
        public string RESPONSE { get; set; }
        public string DESC { get; set; }
        public string responseAPI { get; set; }
        public string inputJson { get; set; }

    }


}

