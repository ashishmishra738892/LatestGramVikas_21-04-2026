
using System;
using System.Web;
using System.Web.Mvc;
using GramVikas.Models;

namespace GramVikas
{
    [AttributeUsage(AttributeTargets.Method | AttributeTargets.Class, AllowMultiple = false)]
    [Serializable]

    public class HasPermissionAttribute : ActionFilterAttribute
    {
        private string _permission;

        public HasPermissionAttribute(string permission)
        {
            this._permission = permission;
        }

        public override void OnActionExecuting(ActionExecutingContext filterContext)
        {



            if (!CHECK_IF_USER_OR_ROLE_HAS_PERMISSION(_permission))
            {
                // If this user does not have the required permission then redirect to login page
                var url = new UrlHelper(filterContext.RequestContext);
                var loginUrl = url.Content("/Home/NotAuthorize");
                filterContext.HttpContext.Response.Redirect(loginUrl, true);
            }
            if (!CHECK_IF_USER_IS_VALID())
            {
                var url = new UrlHelper(filterContext.RequestContext);
                var loginUrl = url.Content("/Account/Login");
                filterContext.HttpContext.Response.Redirect(loginUrl, true);
            }
        }

        public bool CHECK_IF_USER_OR_ROLE_HAS_PERMISSION(string _permission)
        {

            CheckUserPermission _chk = new CheckUserPermission();
            string userid = HttpContext.Current.User.Identity.Name.ToString(); 
            string ipAdd = HttpContext.Current.Request.UserHostAddress;
            string mcAdd = HttpContext.Current.Request.UserHostName;
            string hostAdd = HttpContext.Current.Request.UserHostName;
            return _chk.CHECK_USER_ROLE_PERMISSION(_permission, userid);
        }
        public bool CHECK_IF_USER_IS_VALID()
        {
            CheckUserPermission _chk = new CheckUserPermission();
            return _chk.CHECK_IF_USER_IS_VALID();
        }
    }
   
}