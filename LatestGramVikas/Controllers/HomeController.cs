using System;
using System.Web.Mvc;
using GramVikas.Models;

namespace GramVikas.Controllers
{
    [Authorize]
    public class HomeController :  BaseController
    {
        // GET: Hosaame
        
       
        public ActionResult Index()
        {
            
            TempData["menuId"] = "dashboard";
            return View();
        }
        public PartialViewResult getDashboard(int districtId, int divisionId,int yearId)
        {
            newWork obj = new newWork();
            obj.createdBy = getCreatedBy();
            obj.projectId = getProjectId();
            obj.planId = districtId;
            obj.yearId = yearId;
            obj.optMode = "getDashboard";
            return PartialView("_pvDashboard", obj.getDataSet());
        }
        public ActionResult Index1()
        {
            newWork obj = new newWork();
            obj.createdBy = getCreatedBy();
            obj.projectId = getProjectId();
            obj.optMode = "getDashboard";
            TempData["menuId"] = "dashboard1";
            return View(obj.getDataSet());
        }

        public PartialViewResult getEmployeeTypeWise( int joiningOfficeId, int retirementOfficeId)
        {
            ReportsDetail obj = new ReportsDetail();
           
                obj.projectId = getProjectId();         
               


            obj.createdBy = getCreatedBy();
            obj.optMode = "getDashboard";
            return PartialView("_pvEmployeeTypeWise", obj.getDataSet());
        }


        public string getPaymentModeWiseGraph(int joiningOfficeId, int retirementOfficeId)
        {
            ReportsDetail obj = new ReportsDetail();

            obj.projectId = getProjectId();
           

            obj.createdBy = getCreatedBy();
            obj.optMode = "PaymentWiseSaleAnalytics";
           
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            JSONString= JSONString.Substring(12, JSONString.Length-12);
            JSONString = JSONString.Substring(0,JSONString.Length - 47);
            return JSONString;

        }

    
        public ActionResult NotAuthorize()
        {
            return View();
        }

        #region District Crud
        //  [HasPermission("categoryMaster")]
        public ActionResult districtMaster()
        {
            TempData["menuId"] = "districtMaster";
            return View();
        }

        public ActionResult districtMasterEdit()
        {
            districtMaster obj = new districtMaster();
            if (TempData["obj"] != null)
            {
                obj = (districtMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getDistrict(districtMaster obj)
        {

            obj.optMode = "select";
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public ActionResult addEditDistrict(string FormCommand)
        {
            districtMaster obj = new Models.districtMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.districtId = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getprojectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("districtMaster");
                }
            }
            else
            {
                return RedirectToAction("districtMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("districtMasterEdit");
        }

        [HttpPost]
        public JsonResult districtMasterSave(districtMaster obj)
        {
            string msg = "";
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.ipAddress = getIpAddress();
            obj.mcAddress = getMcAddress();
            obj.createdBy = getCreatedBy();
            obj.save(out msg);
            return new JsonResult
            {
                Data = msg,
                JsonRequestBehavior = JsonRequestBehavior.AllowGet
            };

        }
        #endregion

        #region workTypeMaster 
        //  [HasPermission("categoryMaster")]
        public ActionResult workTypeMaster()
        {
            TempData["menuId"] = "workTypeMaster";
            return View();
        }
        #endregion

        #region wardMaster 
        //  [HasPermission("categoryMaster")]
        public ActionResult wardMaster()
        {
            TempData["menuId"] = "wardMaster";
            return View();
        }
        #endregion

        #region nikayMaster 
        //  [HasPermission("categoryMaster")]
        public ActionResult nikayMaster()
        {
            TempData["menuId"] = "nikayMaster";
            return View();
        }
        #endregion
        
        #region malinBastiMaster 
        //  [HasPermission("categoryMaster")]
        public ActionResult malinBastiMaster()
        {
            TempData["menuId"] = "malinBastiMaster";
            return View();
        }
        #endregion


        #region ApplicationForFund 
        //  [HasPermission("categoryMaster")]
        public ActionResult ApplicationForFund()
        {
            TempData["menuId"] = "ApplicationForFund";
            return View();
        }
        #endregion

        #region BastiSurveyEdit 
        //  [HasPermission("categoryMaster")]
        public ActionResult BastiSurveyEdit()
        {
            TempData["menuId"] = "BastiSurveyEdit";
            return View();
        }
        #endregion  

        #region zoneMasterEdit 
        //  [HasPermission("categoryMaster")]
        public ActionResult zoneMasterEdit()
        {
            TempData["menuId"] = "zoneMasterEdit";
            return View();
        }
        #endregion 

    }
}