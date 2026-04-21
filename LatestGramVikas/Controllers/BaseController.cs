using Antlr.Runtime;
using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.NetworkInformation;
using System.Net.Sockets;
using System.Security.Principal;
using System.Web;
using System.Web.Mvc;
using System.Web.Routing;
using System.Web.Security;
using GramVikas.Models;
using System.Data;

namespace GramVikas.Controllers
{
    public class BaseController : Controller
    {
        private int companyId = 1;
        private int projectId = 0;
        private string userId = "";
        private string ddoCode = "" ;
        private string treaCode = "";
        private string schemeCode = "";
        private string finYear = "";
        // GET: /Base/

        public BaseController()
        {
            try
            {
                var currentuser = System.Threading.Thread.CurrentPrincipal;
                var context = new UsersContext();
                var username = currentuser.Identity.Name;
                var user = context.UserProfiles.SingleOrDefault(u => u.UserName == username);
                if(user!=null)
                {
                    this.companyId = user.companyId;
                    this.projectId = user.projectId;
                }
                else
                {
                    this.companyId = 0;
                    this.projectId = 0;


                }
               
                this.userId = username;
                projectDetail project = new projectDetail();
                project.createdBy = currentuser.Identity.Name;
                project.optMode = "getCodes";
                DataSet dt= new DataSet();
                dt = project.getDataSet();
                if(dt!=null)
                {
                    if(dt.Tables.Count>0)
                    {
                        if (dt.Tables[0]!=null)
                        {
                            if (dt.Tables[0].Rows.Count>0)
                            {
                                this.treaCode = dt.Tables[0].Rows[0]["treaCode"].ToString();
                                this.ddoCode = dt.Tables[0].Rows[0]["ddoCode"].ToString();
                                this.schemeCode = dt.Tables[0].Rows[0]["schemeCode"].ToString();
                                this.finYear = dt.Tables[0].Rows[0]["yearName"].ToString();

                            }
                        }
                    }
                }
                


                if (jsonConverter.jsonConverter.strPath == "" || jsonConverter.jsonConverter.strPath == null)
                {
                    jsonConverter.jsonConverter.strPath = AppDomain.CurrentDomain.BaseDirectory + "App_Data\\key.mdb";
                }
            }
            catch(Exception)
            {

            }

        }
        protected override void HandleUnknownAction(string actionName)
        {
            this.Invoke404NotFound(HttpContext);
        }

        public ActionResult Invoke404NotFound(HttpContextBase httpContext)
        {
            IController errorController = new ErrorController();
            var errorRoute = new RouteData();
            errorRoute.Values.Add("controller", "error");
            errorRoute.Values.Add("action", "NotFound");
            errorRoute.Values.Add("url", httpContext.Request.Url.OriginalString);
            errorController.Execute(new RequestContext(httpContext, errorRoute));
            return new EmptyResult();
        }
        protected override void OnException(ExceptionContext filterContext)
         {
            try
            { 
            string exp = filterContext.Exception.StackTrace.ToString();
            string msg = "";
            app_error_log obj = new app_error_log();
            obj.optMode = "Insert";
            obj.createdBy = getCreatedBy();
            obj.projectId = getProjectId();            
            obj.error = exp;
            obj.errorInnerMessage = filterContext.Exception.InnerException!=null? filterContext.Exception.InnerException.ToString():"";
            obj.errorMessage = filterContext.Exception.Message!=null? filterContext.Exception.Message.ToString():"";
            obj.errorType = filterContext.Exception.GetType()!=null?filterContext.Exception.GetType().ToString():"";
            obj.errorNumber = filterContext.Exception.InnerException != null ? (filterContext.Exception.InnerException as Win32Exception).ErrorCode.ToString():"";
            obj.save(out msg);
            TempData["app_error_log"] = obj;
            filterContext.ExceptionHandled = true;
            //Response.Redirect("~/Error/Index", true);//new RedirectToRouteResult(new System.Web.Routing.RouteValueDictionary(new { action = "Login", controller = "Account" }));
            }
            catch(Exception e )
            {
                Response.Redirect("~/Error/Index", true);
            }

        }
        // GET: Base
        public int getProjectId()
        {
            return this.projectId;
        }
        public int getCompanyId()
        {
            return this.companyId;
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
        public string getMcAddress()
        {
            string mcAddress = "mcAddress";
            return mcAddress;
        }

        public string getHostAddress()
        {
            return "hostAddress";
        }
        public string getCreatedBy()
        {
            return this.userId;
        }
        public string getDdoCode()
        {
            return this.ddoCode;
        }
        public string getTreaCode()
        {
            return this.treaCode;
        }
        public string getSchemeCode()
        {
            return this.schemeCode;
        }
        public string getFinYear()
        {
            return this.finYear;
        }


    }
}