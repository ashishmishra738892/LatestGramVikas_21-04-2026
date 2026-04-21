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
    public class ReportsController : BaseController
    {
        #region Notification
        public ActionResult notificationReport()
        {

            return View();
        }


        #endregion

        #region allProposedWorkReportds

        #region getProposedWorkDetails
        public ActionResult getProposedWorkDetails()
        {
            TempData["menuId"] = "getProposedWorkDetails";
            return View();
        }
        [HttpPost]
        public string getProposedWorkDetails(ReportsDetail obj)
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

        #region bastiSurveyReport
        public ActionResult bastiSurveyReport()
        {
            TempData["menuId"] = "bastiSurveyReport";
            return View();
        }
        [HttpPost]
        public string bastiSurveyReport(ReportsDetail obj)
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

        #region BastiReport83
        public ActionResult BastiReport83()
        {
            TempData["menuId"] = "BastiReport83";
            return View();
        }
        [HttpPost]
        public string BastiReport83(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.schemeType = "1";
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        #endregion

        #region BastiReport37
        public ActionResult BastiReport37()
        {
            TempData["menuId"] = "BastiReport37";
            return View();
        }
        [HttpPost]
        public string BastiReport37(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.schemeType = "2";
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        #endregion

        #region sanctionedWorkReport83
        public ActionResult sanctionedWorkReport83()
        {
            TempData["menuId"] = "sanctionedWorkReport83";
            return View();
        }
        [HttpPost]
        public string sanctionedWorkReport83(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.schemeType = "1";
            obj.applicationType = "3";
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        #endregion
        #region sanctionedWorkReport37
        public ActionResult sanctionedWorkReport37()
        {
            TempData["menuId"] = "sanctionedWorkReport37";
            return View();
        }
        [HttpPost]
        public string sanctionedWorkReport37(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.schemeType = "2";
            obj.applicationType = "3";
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        #endregion
        #endregion

        #region DPRDetails
        public ActionResult dprDetails()
        {
            TempData["menuId"] = "dprDetails";
            return View();
        }
        [HttpPost]
        public string dprDetails(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }


        public ActionResult dprNotUploadedDetails()
        {
            TempData["menuId"] = "dprNotUploadedDetails";
            return View();
        }
        [HttpPost]
        public string dprNotUploadedDetails(ReportsDetail obj)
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

        #region goOrder
        public ActionResult selectGoDetails()
        {
            TempData["menuId"] = "selectGoDetails";
            return View();
        }
        [HttpPost]
        public string selectGoDetails(ReportsDetail obj)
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

        #region workAssignedIA
        public ActionResult workAssignedIA()
        {
            TempData["menuId"] = "workAssignedIA";
            return View();
        }
        [HttpPost]
        public string workAssignedIA(ReportsDetail obj)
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

        #region koshagarLog
        public ActionResult koshagarLog()
        {
            TempData["menuId"] = "koshagarLog";
            return View();
        }
        [HttpPost]
        public string koshagarLog(ReportsDetail obj)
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

        #region transactionLog
        public ActionResult transactionLog()
        {
            TempData["menuId"] = "transactionLog";
            return View();
        }
        [HttpPost]
        public string transactionLog(ReportsDetail obj)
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

        #region selectWorkForFirstInstallmentStatus
        public ActionResult selectWorkForFirstInstallmentStatus()
        {
            TempData["menuId"] = "selectWorkForFirstInstallmentStatus";
            return View();
        }
        [HttpPost]
        public string selectWorkForFirstInstallmentStatus(ReportsDetail obj)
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

        #region userProfile
        public ActionResult userProfile()
        {
            TempData["menuId"] = "userProfile";
            return View();
        }
        [HttpPost]
        public string userProfile(ReportsDetail obj)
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

        #region IAWise
        [HttpPost]
        public string IDAWorkNotification(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getWorkNotification());
            return JSONString;
        }

        public ActionResult WorkStatusIA()
        {
            TempData["menuId"] = "WorkStatusIA";
            return View();
        }
        [HttpPost]
        public string dprIAWorkStatus(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getWorkProcessDataSet());
            return JSONString;
        }


        public ActionResult IAWise()
        {
            TempData["menuId"] = "IAWise";
            return View();
        }
        [HttpPost]
        public string IAWise(ReportsDetail obj)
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

        #region dtodTransfer
        public ActionResult dtodTransfer()
        {
            TempData["menuId"] = "dtodTransfer";
            return View();
        }
        [HttpPost]
        public string dtodTransfer(ReportsDetail obj)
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

        #region All Work Report 
        public ActionResult AllWorkReport()
        {
            return View();
        }
        [HttpPost]
        public string getAllWork(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDrillReport());
            return JSONString;
        }
        [HttpPost]
        public string getVidhayakWiseWork(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getVidhayakWiseWorkDataSet());
            return JSONString;
        }
        [HttpPost]
        public string getAllMLAWiseWork(ReportsDetail obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getMLAWiseWorkDataSet());
            return JSONString;
        }
        [HttpPost]
        public ActionResult getMLAWiseWorkById(ReportsDetail obj,string workId)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            obj.optMode = "getWorkById";
            DataSet ds=obj.getMLAWiseWorkDataSet();
            obj.dtWorkDetails=ds.Tables[0];
            return View(obj);
        }
        #endregion
    }
}
