using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using GramVikas.Models;

namespace GramVikas.Controllers
{
    [Authorize]
    
    public class TransactionController : BaseController
    {
        // GET: Transactions
        
        public ActionResult Index()
        {
            return View();
        }


        public ActionResult About()
        {
            return View();
        }
        public ActionResult Contact()
        {
            return View();
        }
        public static string Base64Encode(string text)
        {
            return System.Convert.ToBase64String(System.Text.Encoding.UTF8.GetBytes(text));
        }

       
        public ActionResult NotAuthorize()
        {
            return View();
        }

    }
}