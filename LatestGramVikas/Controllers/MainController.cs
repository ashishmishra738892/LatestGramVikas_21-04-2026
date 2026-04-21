using System;
using System.Web.Mvc;
using GramVikas.Models;

namespace GramVikas.Controllers
{
    
    public class MainController :  BaseController
    {
        // GET: Home

        #region IAWisePhysical
        public ActionResult IAWisePhysical()
        {
            TempData["menuId"] = "IAWisePhysical";
            return View();
        }
        [HttpPost]
        public string IAWisePhysical(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        #endregion
        public ActionResult Index()
        {
            
            TempData["menuId"] = "dashboard";
            return View();
        }
        public ActionResult dashboard()
        {
            TempData["menuId"] = "dashboard";
            return View();
        }
        public ActionResult Home()
        {
            TempData["menuId"] = "dashboard";
            //string a = AccessKeyGenerator.GenerateAccessKey("upops");
           
            return View();
        }


        [HttpPost]
        public string dashboard(ReportsDetail obj)
        {
            obj.optMode = "districtWiseApplication";
            obj.projectId = 1;
            //obj.optMode = "districtWiseApplication";
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        public PartialViewResult getDistrictWise(int districtId, int divisionId, int yearId, int seatTypeId, int seatId)
        {
            ReportsDetail obj = new ReportsDetail();
            obj.districtId = districtId;
            obj.divisionId = divisionId;
            obj.yearId = yearId;

            obj.optMode = "districtWiseApplication";
            return PartialView("_pvDistrictWiseApplication", obj.getDataSet());
        }
        public PartialViewResult getDistrictWiseHome(int districtId, int divisionId, int yearId,int seatTypeId,int seatId)
        {
            ReportsDetail obj = new ReportsDetail();
            obj.districtId = districtId;
            obj.divisionId = divisionId;
            obj.yearId = yearId;
            obj.seatTypeId = seatTypeId;
            obj.seatId = seatId;
            obj.optMode = "DashboardFigures";
            return PartialView("_pvDistrictWiseApplicationHome", obj.getDataSet());
        }

        [HttpPost]
        public string getNikayDistrictWise(ReportsDetail obj)
        {

            obj.projectId = 1;
            if (obj.optMode == null)
            {
                obj.optMode = "nikayWiseApplication";
            }
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }
        public PartialViewResult getGraph(int districtId, int yearId, string optMode, int seatTypeId, int seatId)
        {
            ReportsDetail obj = new ReportsDetail();
            obj.districtId = districtId;
            obj.yearId = yearId;
            obj.optMode = optMode;
            obj.seatTypeId = seatTypeId;
            obj.seatId = seatId;
            return PartialView("_pvEmployeeTypeWise", obj.getDataSet());
        }
        #region MLAWiseFundRelease
        public ActionResult MLAWiseFundRelease()
        {
            TempData["menuId"] = "MLAWiseFundRelease";
            return View();
        }
        [HttpPost]
        public string MLAWiseFundRelease(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        #endregion

        #region DistrictWiseWorkCountsss
        public ActionResult DistrictWiseWorkCounts()
        {
            TempData["menuId"] = "DistrictWiseWorkCounts";
            return View();
        }
        [HttpPost]
        public string DistrictWiseWorkCounts(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        #endregion

        #region MLAWiseWorkCounts
        public ActionResult MLAWiseWorkCounts()
        {
            TempData["menuId"] = "MLAWiseWorkCounts";
            return View();
        }
        [HttpPost]
        public string MLAWiseWorkCounts(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        #endregion


        #region DistrictWiseFundRelease
        public ActionResult DistrictWiseFundRelease()
        {
            TempData["menuId"] = "DistrictWiseFundRelease";
            return View();
        }
        [HttpPost]
        public string DistrictWiseFundRelease(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        #endregion


        #region mlaProfile
        public ActionResult mlaProfile()
        {
            TempData["menuId"] = "mlaProfile";
            return View();
        }
        [HttpPost]
        public string mlaProfile(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        #endregion

        #region districtProfile
        public ActionResult districtProfile()
        {
            TempData["menuId"] = "districtProfile";
            return View();
        }
        [HttpPost]
        public string districtProfile(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        #endregion


        #region Expense Summary
        public ActionResult expenseSummaryDetails()
        {
            TempData["menuId"] = "expenseSummaryDetails";
            return View();
        }
        [HttpPost]
        public string expenseSummaryDetails(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        public ActionResult expenseSummaryDetailsDistrictWise()
        {
            TempData["menuId"] = "expenseSummaryDetailsDistrictWise";
            return View();
        }
        [HttpPost]
        public string expenseSummaryDetailsDistrictWise(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        public ActionResult expenseSummaryDetailsIAWise()
        {
            TempData["menuId"] = "expenseSummaryDetailsIAWise";
            return View();
        }
        [HttpPost]
        public string expenseSummaryDetailsIAWise(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        #endregion

        #region WorkPaymentDetails
        public ActionResult WorkPaymentDetails()
        {
            TempData["menuId"] = "WorkPaymentDetails";
            return View();
        }
        [HttpPost]
        public string WorkPaymentDetails(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        #endregion

        public ActionResult NotAuthorize()
        {
            return View();
        }

      

    }
}