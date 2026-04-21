using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using GramVikas.Models;

namespace GramVikas.Controllers
{
    public class ErrorController : Controller
    {
        // GET: Error
        public ActionResult Index()
        {
            app_error_log obj = new app_error_log();
            if (TempData["app_error_log"]!=null)
            {
                obj = TempData["app_error_log"] as app_error_log;
                if(obj.errorType== "System.Web.HttpCompileException")
                {
                    TempData["app_error_log"] = obj;
                    Response.Redirect("~/Error/InternalServerError", true);
                
            }
            }
            return View();
        }
        public ActionResult NotFound()
        {
            return View();
        }
        public ActionResult InternalServerError()
        {
            app_error_log obj = new app_error_log();
            if (TempData["app_error_log"] != null)
            {
                obj = TempData["app_error_log"] as app_error_log;

            }
                return View(obj);
        }
    }
}