using System.Web.Mvc;
using GramVikas.Models;
namespace GramVikas.Controllers
{
    
    public class DropdownBinderController : BaseController
    {
        // GET: DropdownBinderss
        public ActionResult Index()
        {
            return View();
        }
        public ActionResult fillDropdown(ddlBinder obj)
        {
            if(obj.projectId<=0)
            { 
            obj.projectId = getProjectId();
            }
            obj.companyId = getCompanyId();
            obj.createdBy = getCreatedBy();
            var data = obj.getDataToBind();
            return Json(data.ToArray(), JsonRequestBehavior.AllowGet);
        }
        public ActionResult fillMenu(ddlBinder obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.companyId = getCompanyId();
            obj.createdBy = getCreatedBy();
            var data = obj.getDropDownMenu();
            return Json(data.ToArray(), JsonRequestBehavior.AllowGet);
        }
       
        
    }
}