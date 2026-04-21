using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Helpers;
using System.Web.Http;
using System.Web.Mvc;
using System.Web.Optimization;
using System.Web.Routing;
using GramVikas.Models;



namespace GramVikas
{
    // Note: For instructions on enabling IIS6 or IIS7 classic mode, 
    // visit http://go.microsoft.com/?LinkId=9394801

    public class MvcApplication : System.Web.HttpApplication
    {
        protected void Application_Start()
        {
           // RouteTable.Routes.MapHubs();
            AreaRegistration.RegisterAllAreas();
            WebApiConfig.Register(GlobalConfiguration.Configuration);
            FilterConfig.RegisterGlobalFilters(GlobalFilters.Filters);
            RouteConfig.RegisterRoutes(RouteTable.Routes);
            BundleConfig.RegisterBundles(BundleTable.Bundles);
            AuthConfig.RegisterAuth();
            BundleTable.EnableOptimizations = true;

            AntiForgeryConfig.SuppressIdentityHeuristicChecks = true;
        }
        protected void Appliction_Error()
        {
            Exception ex = Server.GetLastError();
            
            if (ex is HttpAntiForgeryException)
            {
                string exp = ex.Message.ToString();
                string msg = "";
                app_error_log obj = new app_error_log();
                obj.optMode = "Insert";
                obj.createdBy = "admin";
                obj.projectId = 15;

                obj.error = exp;
                obj.save(out msg);
               
                Session.Abandon();
                Response.Clear();
                Server.ClearError(); //make sure you log the exception first
                Response.Redirect("~/Error/Index", true);
            }
            else
            {
                string exp = ex.Message.ToString();
                string msg = "";
                app_error_log obj = new app_error_log();
                obj.optMode = "Insert";
                obj.createdBy = "admin";
                obj.projectId = 15;
                obj.error = exp;
                obj.save(out msg);
                Session.Abandon();
                Response.Clear();
                Server.ClearError(); //make sure you log the exception first
                Response.Redirect("~/Error/Index", true);
            }
        }
    }
}