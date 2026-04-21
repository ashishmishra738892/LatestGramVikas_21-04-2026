using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.IO;
using System.Linq;
using System.Net.Mail;
using System.Reflection;
using System.Web;
using System.Web.Mvc;
using GramVikas.Models;
using Microsoft.AspNet.SignalR.Hosting;
using Newtonsoft.Json;
using RabbitMQ.Client.Framing.Impl;
using WebMatrix.WebData;

namespace GramVikas.Controllers
{
    [Authorize]
    public class MasterController : BaseController
    {
        // GET: Master
        public static string Base64Encode(string text)
        {
            return System.Convert.ToBase64String(System.Text.Encoding.UTF8.GetBytes(text));
        }

        #region Category Master
        public ActionResult categoryMaster()
        {
            TempData["menuId"] = "categoryMaster";
            return View();
        }

        public ActionResult categoryMasterEdit()
        {
            TempData["menuId"] = "categoryMaster";
            categoryMaster obj = new categoryMaster();
            if (TempData["obj"] != null)
            {
                obj = (categoryMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getCategory(categoryMaster obj)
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
        public ActionResult addEditCategory(string FormCommand)
        {
            categoryMaster obj = new Models.categoryMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.categoryId = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getOutletId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("categoryMaster");
                }
            }
            else
            {
                return RedirectToAction("categoryMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("categoryMasterEdit");
        }

        [HttpPost]
        public JsonResult categoryMasterSave(categoryMaster obj)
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

        #region DtoDTransfer Master
        public ActionResult DtoDTransferMaster()
        {
            TempData["menuId"] = "DtoDTransferMaster";
            return View();
        }

        public ActionResult DtoDTransferMasterEdit()
        {
            TempData["menuId"] = "DtoDTransferMaster";
            DtoDTransferMaster obj = new DtoDTransferMaster();
            if (TempData["obj"] != null)
            {
                obj = (DtoDTransferMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getDtoDTransfer(DtoDTransferMaster obj)
        {

            obj.optMode = "select";
            obj.createdBy = getCreatedBy();
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public ActionResult addEditDtoDTransfer(string FormCommand)
        {
            DtoDTransferMaster obj = new Models.DtoDTransferMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.DtoDTransferId = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getOutletId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("DtoDTransferMaster");
                }
            }
            else
            {
                return RedirectToAction("DtoDTransferMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("DtoDTransferMasterEdit");
        }

        [HttpPost]
        public JsonResult DtoDTransferMasterSave(DtoDTransferMaster obj)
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


        #region Work  ADD/Update

        public ActionResult updateWorkbyId()
        {
            TempData["menuId"] = "updateWorkbyId";
            return View();
        }
        public PartialViewResult getWorkById(long id)
        {
            newWork obj = new newWork();
            obj.workId = id;
            obj.createdBy = getCreatedBy();
            obj.optMode = "getWorkById";
            obj.getWorkDetail();
            ViewData["workId"] = id;
            return PartialView("_viewgetWorkById", obj.dsWorkDetails);
        }
        public PartialViewResult updategetWorkById(long id)
        {
            newWork obj = new newWork();
            obj.workId = id;
            obj.createdBy = getCreatedBy();
            obj.optMode = "getWorkById";
            obj.getWorkDetail();
            ViewData["workId"] = id;
            return PartialView("_updategetWorkById", obj.dsWorkDetails);
        }
        #endregion



        #endregion

        public ActionResult offlinePayments()
        {
            TempData["menuId"] = "offlinePayments";
            return View();
        }

        [AllowAnonymous]
        [OutputCache(NoStore = true, Duration = 0, VaryByParam = "None")]
        public ActionResult offlinePaymentsEdit()
        {
            TempData["menuId"] = "offlinePayments";
            newWork obj = new newWork();
            obj.ctrl= conClass.connectString;
            if (TempData["obj"] != null)
            {
                obj = (newWork)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }

        public string manualPaidWorks(newWork obj)
        {
            obj.optMode = "manualPaidWorks";
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }


        public ActionResult offlineSecondPayments()
        {
            TempData["menuId"] = "offlineSecondPayments";
            return View();
        }
        public ActionResult offlineSecondPaymentsEdit()
        {
            TempData["menuId"] = "offlineSecondPayments";
            newWork obj = new newWork();
            if (TempData["obj"] != null)
            {
                obj = (newWork)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }

        public string manualSecondPaidWorks(newWork obj)
        {
            obj.optMode = "manualSecondPaidWorks";
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        #region mlaProfile
        public ActionResult mlaProfileMaster()
        {
            TempData["menuId"] = "mlaProfileMaster";
            return View();
        }

        public ActionResult mlaProfileMasterEdit()
        {
            TempData["menuId"] = "mlaProfileMaster";
            mlaProfileMaster obj = new mlaProfileMaster();
            if (TempData["obj"] != null)
            {
                obj = (mlaProfileMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getMlaProfile(mlaProfileMaster obj)
        {

            obj.optMode = "select";
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public ActionResult addEditMlaProfile(string FormCommand)
        {
            mlaProfileMaster obj = new Models.mlaProfileMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.contactId = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("mlaProfileMaster");
                }
            }
            else
            {
                return RedirectToAction("mlaProfileMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("mlaProfileMasterEdit");
        }

        [HttpPost]
        public JsonResult mlaProfileSave(mlaProfileMaster obj)
        {
            string msg = "";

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

        #region districtProfile
        public ActionResult districtProfileMaster()
        {
            TempData["menuId"] = "districtProfileMaster";
            return View();
        }

        public ActionResult districtProfileMasterEdit()
        {
            TempData["menuId"] = "districtProfileMaster";
            districtProfileMaster obj = new districtProfileMaster();
            if (TempData["obj"] != null)
            {
                obj = (districtProfileMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getDistrictProfile(districtProfileMaster obj)
        {

            obj.optMode = "select";
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public ActionResult addEditDistrictProfile(string FormCommand)
        {
            districtProfileMaster obj = new Models.districtProfileMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.contactId = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("districtProfileMaster");
                }
            }
            else
            {
                return RedirectToAction("districtProfileMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("districtProfileMasterEdit");
        }

        [HttpPost]
        public JsonResult districtProfileSave(districtProfileMaster obj)
        {
            string msg = "";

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

        #region PLA Code
        public ActionResult plaCodeMaster()
        {
            TempData["menuId"] = "plaCodeMaster";
            return View();
        }

        public ActionResult plaCodeMasterEdit()
        {
            TempData["menuId"] = "plaCodeMaster";
            plaCodeMaster obj = new plaCodeMaster();
            if (TempData["obj"] != null)
            {
                obj = (plaCodeMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getPlaCode(plaCodeMaster obj)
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
        public ActionResult addEditPlaCode(string FormCommand)
        {
            plaCodeMaster obj = new Models.plaCodeMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.plaCodeId = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getOutletId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("plaCodeMaster");
                }
            }
            else
            {
                return RedirectToAction("plaCodeMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("plaCodeMasterEdit");
        }

        [HttpPost]
        public JsonResult plaCodeMasterSave(plaCodeMaster obj)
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

        #region Seat
        public ActionResult seatMaster()
        {
            TempData["menuId"] = "seatMaster";
            return View();
        }

        public ActionResult seatMasterEdit()
        {
            TempData["menuId"] = "seatMaster";
            seatMaster obj = new seatMaster();
            if (TempData["obj"] != null)
            {
                obj = (seatMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getSeat(seatMaster obj)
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
        public ActionResult addEditSeat(string FormCommand)
        {
            seatMaster obj = new Models.seatMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.seatId = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getOutletId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("seatMaster");
                }
            }
            else
            {
                return RedirectToAction("seatMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("seatMasterEdit");
        }

        [HttpPost]
        public JsonResult seatMasterSave(seatMaster obj)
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

        [HttpPost]
        public ActionResult MarkAsRead(newWork obj)
        {
            string msg = "";


            try
            {
                obj.mcAddress = getMcAddress();
                obj.ipAddress = getIpAddress();
                obj.markAsRead(out msg);
                return Json(new { msg });
            }
            catch (Exception ex)
            {
                return Json(new
                {
                    msg = "Error occurred: " + ex.Message + "|3",
                    result = 0
                });
            }
        }                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              

        [HttpPost]
        public ActionResult UploadBeforeIAWorkImage(newWork obj)
        {
            string msg = "";

            if (Request.Files.Count == 0)
            {
                return Json(new { msg = "No file selected|3" });
            }

            try
            {
                HttpPostedFileBase file = Request.Files[0];
                if (file == null || file.ContentLength == 0)
                {
                    return Json(new { msg = "No file selected|3" });
                }
                if (file.ContentLength > 2 * 1024 * 1024)
                {
                    return Json(new { msg = "File size exceeds 2 MB|3" });
                }

                string[] allowedTypes = { "image/jpeg", "image/png", "image/jpg" };
                if (!allowedTypes.Contains(file.ContentType))
                {
                    return Json(new { msg = "Only JPG / PNG images allowed|3" });
                }

                var guid = Guid.NewGuid().ToString("N");
                var ctrl = "BeforeIAWorkImage";


                string extension = Path.GetExtension(file.FileName);
                string safeFileName = Path.GetFileNameWithoutExtension(file.FileName)
                                        .Replace(" ", "_")
                                        .Replace("~", "-");
                string folderPath = Server.MapPath("~/Uploads/Files/" + ctrl + "/");
                if (!Directory.Exists(folderPath))
                {
                    Directory.CreateDirectory(folderPath);
                }

                string finalFileName = $"{ctrl}_{guid}{extension}";
                foreach (string oldFile in Directory.GetFiles(folderPath, $"{guid}_*"))
                {
                    System.IO.File.Delete(oldFile);
                }

                string savePath = Path.Combine(folderPath, finalFileName);
                file.SaveAs(savePath);

                string signedPath = $"/Uploads/Files/{ctrl}/{finalFileName}";

                obj.workBeforeImageUrl = signedPath;
                obj.updateBeforeIAImage(out msg);

                if (string.IsNullOrEmpty(msg))
                {
                    msg = "File Uploaded Successfully|1";
                }

                return Json(new { msg });
            }
            catch (Exception ex)
            {
                return Json(new
                {
                    msg = "Error occurred: " + ex.Message + "|3",
                    result = 0
                });
            }
        }


        [HttpPost]
        public string ViewUploadBeforeIAWorkImage(newWork obj)
        {
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.GetBeforeIAImage());
            return JSONString;
        }



        #region Budget
        public ActionResult budgetMaster()
        {
            TempData["menuId"] = "budgetMaster";
            return View();
        }
        public ActionResult budgetMasterEditForDistrict()
        {
            TempData["menuId"] = "budgetMaster";
            budgetMaster obj = new budgetMaster();
            if (TempData["obj"] != null)
            {
                obj = (budgetMaster)TempData["obj"];
            }
            else
            {
                return RedirectToAction("budgetMaster");
            }

            return View(obj);
        }
        public ActionResult budgetMasterEdit()
        {
            TempData["menuId"] = "budgetMaster";
            budgetMaster obj = new budgetMaster();
            if (TempData["obj"] != null)
            {
                obj = (budgetMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getBudget(budgetMaster obj)
        {

            obj.optMode = "select";
            obj.createdBy=getCreatedBy();
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public ActionResult addEditBudget(string FormCommand)
        {
            budgetMaster obj = new Models.budgetMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.budgetId = long.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getOutletId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("budgetMaster");
                }
            }else if (FormCommand.Contains("Budget"))
            {
                obj.budgetId = long.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getOutletId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "updateOldYearRemainingBudget";
                    TempData["obj"] = obj;
                    return RedirectToAction("budgetMasterEditForDistrict");
                }
                else
                {
                    return RedirectToAction("budgetMaster");
                }
            }
            else
            {
                return RedirectToAction("budgetMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("budgetMasterEdit");
        }

        [HttpPost]
        public JsonResult budgetMasterSave(budgetMaster obj)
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

        #region Nda
        public ActionResult ndaMaster()
        {
            TempData["menuId"] = "ndaMaster";
            return View();
        }

        public ActionResult ndaMasterEdit()
        {
            TempData["menuId"] = "ndaMaster";
            ndaMaster obj = new ndaMaster();
            if (TempData["obj"] != null)
            {
                obj = (ndaMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getNda(ndaMaster obj)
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
        public ActionResult addEditNda(string FormCommand)
        {
            ndaMaster obj = new Models.ndaMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.ndaId = long.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getOutletId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("ndaMaster");
                }
            }
            else
            {
                return RedirectToAction("ndaMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("ndaMasterEdit");
        }

        [HttpPost]
        public JsonResult ndaMasterSave(ndaMaster obj)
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

        #region Zone
        [AllowAnonymous]
        [OutputCache(NoStore = true, Duration = 0, VaryByParam = "None")]
        public ActionResult zoneMaster()
        {
            TempData["menuId"] = " zoneMaster";
            AllowAnonymouses();
            return View();
        }
       

        public ActionResult zoneMasterEdit()
        {
            zoneMaster obj = new zoneMaster();
            if (TempData["obj"] != null)
            {
                obj = (zoneMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getZone(zoneMaster obj)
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
        public ActionResult addEditZone(string FormCommand)
        {
            zoneMaster obj = new Models.zoneMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.zoneId = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getOutletId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("zoneMaster");
                }
            }
            else
            {
                return RedirectToAction("zoneMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("zoneMasterEdit");
        }

        [HttpPost]
        public JsonResult zoneMasterSave(zoneMaster obj)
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

        #region Division
        public ActionResult divisionMaster()
        {
            TempData["menuId"] = "divisionMaster";
            return View();
        }

        public ActionResult divisionMasterEdit()
        {
            TempData["menuId"] = "divisionMaster";
            divisionMaster obj = new divisionMaster();
            if (TempData["obj"] != null)
            {
                obj = (divisionMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getDivision(divisionMaster obj)
        {

            obj.optMode = "select";
            obj.createdBy = getCreatedBy();
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public ActionResult addEditDivision(string FormCommand)
        {
            divisionMaster obj = new Models.divisionMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.divisionId = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getOutletId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("divisionMaster");
                }
            }
            else
            {
                return RedirectToAction("divisionMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("divisionMasterEdit");
        }

        [HttpPost]
        public JsonResult divisionMasterSave(divisionMaster obj)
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

        #region Plan
        public ActionResult planMaster()
        {
            TempData["menuId"] = "planMaster";
            return View();
        }

        public ActionResult planMasterEdit()
        {
            planMaster obj = new planMaster();
            if (TempData["obj"] != null)
            {
                obj = (planMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getPlan(planMaster obj)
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
        public ActionResult addEditPlan(string FormCommand)
        {
            planMaster obj = new Models.planMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.planId = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("planMaster");
                }
            }
            else
            {
                return RedirectToAction("planMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("planMasterEdit");
        }

        [HttpPost]
        public JsonResult planMasterSave(planMaster obj)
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

        #region yeare
        [AllowAnonymous]
        [OutputCache(NoStore = true, Duration = 0, VaryByParam = "None")]
        public ActionResult yearMaster()
        {
            TempData["menuId"] = "yearMaster";
            AllowAnonymouses(); 
            return View();
        }
        [AllowAnonymous]
        [OutputCache(NoStore = true, Duration = 0, VaryByParam = "None")]
        public ActionResult yearMasterEdit()
        {
            TempData["menuId"] = "yearMaster";
            yearMaster obj = new yearMaster();
            obj.yearName1 = conClass.connectString;
            if (TempData["obj"] != null)
            {
                obj = (yearMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getYear(yearMaster obj)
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
        public ActionResult addEditYear(string FormCommand)
        {
            yearMaster obj = new Models.yearMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.yearId = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("yearMaster");
                }
            }
            else
            {
                return RedirectToAction("yearMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("yearMasterEdit");
        }

        [HttpPost]
        public JsonResult yearMasterSave(yearMaster obj)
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

        #region Basti
        public ActionResult bastiMaster()
        {
            TempData["menuId"] = "bastiMaster";
            return View();
        }

        public ActionResult bastiMasterEdit()
        {
            TempData["menuId"] = "bastiMaster";
            bastiMaster obj = new bastiMaster();
            if (TempData["obj"] != null)
            {
                obj = (bastiMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getBasti(bastiMaster obj)
        {

            obj.optMode = "select";
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public ActionResult addEditBasti(string FormCommand)
        {
            bastiMaster obj = new Models.bastiMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.bastiId = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("bastiMaster");
                }
            }
            else
            {
                return RedirectToAction("bastiMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("bastiMasterEdit");
        }

        [HttpPost]
        public JsonResult bastiMasterSave(bastiMaster obj)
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


        #region BastiSurvey
        public ActionResult bastiSurveyMaster()
        {
            TempData["menuId"] = "bastiSurveyMaster";
            return View();
        }

        public ActionResult bastiSurveyMasterEdit()
        {
            bastiSurveyMaster obj = new bastiSurveyMaster();
            if (TempData["obj"] != null)
            {
                obj = (bastiSurveyMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getBastiSurvey(bastiSurveyMaster obj)
        {

            obj.optMode = "select";
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public ActionResult addEditBastiSurvey(string FormCommand)
        {
            bastiSurveyMaster obj = new Models.bastiSurveyMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.bastiSurveyId = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("bastiSurveyMaster");
                }
            }
            else
            {
                return RedirectToAction("bastiSurveyMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("bastiSurveyMasterEdit");
        }

        [HttpPost]
        public JsonResult bastiSurveyMasterSave(bastiSurveyMaster obj)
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

        #region Ward
        public ActionResult wardMaster()
        {
            TempData["menuId"] = "wardMaster";
            return View();
        }

        public ActionResult wardMasterEdit()
        {
            TempData["menuId"] = "wardMaster";
            wardMaster obj = new wardMaster();
            if (TempData["obj"] != null)
            {
                obj = (wardMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getWard(wardMaster obj)
        {

            obj.optMode = "select";
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public ActionResult addEditWard(string FormCommand)
        {
            wardMaster obj = new Models.wardMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.wardId = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("wardMaster");
                }
            }
            else
            {
                return RedirectToAction("wardMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("wardMasterEdit");
        }

        [HttpPost]
        public JsonResult wardMasterSave(wardMaster obj)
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

        #region districtMaster
        public ActionResult districtMaster()
        {
            TempData["menuId"] = "districtMaster";
            return View();
        }

        public ActionResult districtMasterEdit()
        {
            TempData["menuId"] = "districtMaster";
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

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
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
        public ActionResult workTypeMaster()
        {
            TempData["menuId"] = "workTypeMaster";
            return View();
        }

        public ActionResult workTypeMasterEdit()
        {
            TempData["menuId"] = "workTypeMaster";
            workTypeMaster obj = new workTypeMaster();
            if (TempData["obj"] != null)
            {
                obj = (workTypeMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getWorkType(workTypeMaster obj)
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
        public ActionResult addEditWorkType(string FormCommand)
        {
            workTypeMaster obj = new Models.workTypeMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.workTypeId = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("workTypeMaster");
                }
            }
            else
            {
                return RedirectToAction("workTypeMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("workTypeMasterEdit");
        }

        [HttpPost]
        public JsonResult workTypeMasterSave(workTypeMaster obj)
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

        #region proposal
        public ActionResult proposalMaster()
        {
            TempData["menuId"] = "proposalMaster";
            return View();
        }
        public ActionResult backProposalMaster()
        {
            TempData["menuId"] = "backProposalMaster";
            return View();
        }

        public ActionResult proposalMasterEdit()
        {
            TempData["menuId"] = "proposalMasterEdit";
            proposalMaster obj = new proposalMaster();
            if (TempData["obj"] != null)
            {
                obj = (proposalMaster)TempData["obj"];
            }
            else
            {
                obj.guidDetail = Guid.NewGuid().ToString();
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getProposal(proposalMaster obj)
        {

            obj.optMode = "select";
            obj.createdBy = getCreatedBy();
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }
        public string getBackProposal(proposalMaster obj)
        {

            obj.optMode = "selectBack";
            obj.createdBy = getCreatedBy();
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public ActionResult addEditProposal(string FormCommand)
        {
            proposalMaster obj = new Models.proposalMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.proposalId = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("proposalMaster");
                }
            }
            else
            {
                return RedirectToAction("proposalMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("proposalMasterEdit");
        }

        [HttpPost]
        public JsonResult proposalMasterSave(proposalMaster obj)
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

        #region New Work

        public ActionResult allotmentOfWork()
        {
            TempData["menuId"] = "allotmentOfWork";
            return View();
        }

        public ActionResult paymentOfWork()
        {
            TempData["menuId"] = "paymentOfWork";
            return View();
        }
        public ActionResult newWork()
        {
            TempData["menuId"] = "newWork";
            return View();
        }
        public ActionResult oldWork()
        {
            TempData["menuId"] = "oldWorkEdit";
            return View();
        }
        public ActionResult workDetails()
        {
            TempData["menuId"] = "workDetails";
            return View();
        }
        public ActionResult workForDPRApproval()
        {
            TempData["menuId"] = "workForDPRApproval";
            return View();
        }
        public ActionResult dprForGOUpload()
        {
            TempData["menuId"] = "dprForGOUpload";
            return View();
        }
        public ActionResult workForSecondGOUpload()
        {
            TempData["menuId"] = "workForSecondGOUpload";
            return View();
        }
        public ActionResult allotFirstInstallment()
        {
            TempData["menuId"] = "allotFirstInstallment";
            return View();
        }
        public ActionResult billgenerationFirstInstallment()
        {
            TempData["menuId"] = "billgenerationFirstInstallment";
            return View();
        }
        public ActionResult billgenerationSecondInstallment()
        {
            TempData["menuId"] = "billgenerationSecondInstallment";
            return View();
        }
        public ActionResult billStatusFirstInstallment()
        {
            TempData["menuId"] = "billStatusFirstInstallment";
            return View();
        }

        public ActionResult billStatusSecondInstallment()
        {
            TempData["menuId"] = "billStatusSecondInstallment";
            return View();
        }

        public ActionResult demandSecondInstallment()
        {
            TempData["menuId"] = "demandSecondInstallment";
            newWork obj = new newWork();
            obj.optMode = "UpdateSecondInstallment";
            if (TempData["obj"] != null)
            {
                obj = (newWork)TempData["obj"];
            }
            else
            {
                obj.optMode = "updateSecondInstallment";
            }
            if (obj.guidDetail == null)
            {
                obj.guidDetail = Guid.NewGuid().ToString();
            }
            return View(obj);
        }

        public ActionResult workForProgress()
        {
            TempData["menuId"] = "workForProgress";
            return View();
        }
        public ActionResult workForTender()
        {
            TempData["menuId"] = "workForTender";
            return View();
        }

        public ActionResult workForThekedarAllotment()
        {
            TempData["menuId"] = "workForThekedarAllotment";
            return View();
        }
        public ActionResult newWorkEdit()
        {
            TempData["menuId"] = "newWorkEdit";
            newWork obj = new newWork();
            if (TempData["obj"] != null)
            {
                obj = (newWork)TempData["obj"];
            }
            else
            {
                obj.optMode = "insertProposedWork";
            }
            if (obj.guidDetail == null)
            {
                obj.guidDetail = Guid.NewGuid().ToString();
            }
            return View(obj);
        }

        public ActionResult assignIA()
        {
            TempData["menuId"] = "workDetails";
            newWork obj = new newWork();
            if (TempData["obj"] != null)
            {
                obj = (newWork)TempData["obj"];
            }
            else
            {
                RedirectToAction("workDetails");
            }

            return View(obj);
        }

        public ActionResult oldWorkEdit()
        {
            TempData["menuId"] = "oldWorkEdit";
            newWork obj = new newWork();
            if (TempData["obj"] != null)
            {
                obj = (newWork)TempData["obj"];
            }
            else
            {
                obj.optMode = "insertOldWork";
            }
            if (obj.guidDetail == null)
            {
                obj.guidDetail = Guid.NewGuid().ToString();
            }
            return View(obj);
        }
        public string getWork(newWork obj)
        {
            if (obj.optMode == null)
            {
                obj.optMode = "select";
            }
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }
        public string getOldWork(newWork obj)
        {
            if (obj.optMode == null)
            {
                obj.optMode = "selectOld";
            }
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }
        [HttpPost]
        public ActionResult addEditOldWork(string FormCommand)
        {
            newWork obj = new Models.newWork();
            if (FormCommand.Contains("Edit"))
            {
                obj.workId = long.Parse(FormCommand.Split('_')[1].ToString());
                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "UpdateOldWork";

                }
                else
                {
                    return RedirectToAction("oldWork");
                }
            }

            else
            {
                return RedirectToAction("oldWork");
            }
            TempData["obj"] = obj;
            return RedirectToAction("oldWorkEdit");
        }

        [HttpPost]
        public ActionResult addEditWork(string FormCommand)
        {
            newWork obj = new Models.newWork();
            if (FormCommand.Contains("Edit"))
            {
                obj.workId = long.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("newWork");
                }
            }
            else if (FormCommand.Contains("View"))
            {
                obj.workId = long.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "View";

                }
                else
                {
                    return RedirectToAction("newWork");
                }
            }
            else if (FormCommand.Contains("AddIA"))
            {
                obj.workId = long.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {

                    obj.optMode = "UpdateIA";
                    TempData["obj"] = obj;
                    return RedirectToAction("assignIA");

                }
                else
                {
                    return RedirectToAction("workDetails");
                }
            }
            else
            {
                return RedirectToAction("newWork");
            }
            TempData["obj"] = obj;
            return RedirectToAction("newWorkEdit");
        }

        [HttpPost]
        public ActionResult addEditWorkFirstInstallment(string FormCommand)
        {
            newWork obj = new Models.newWork();
            if (FormCommand.Contains("FirstInstallment"))
            {
                obj.workId = long.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "UpdateFirstInstallmentByHQ";

                }
                else
                {
                    return RedirectToAction("allotFirstInstallment");
                }
            }

            else
            {
                return RedirectToAction("allotFirstInstallment");
            }
            TempData["obj"] = obj;
            return RedirectToAction("UpdateFirstInstallmentByHQ");
        }

        [HttpPost]
        public ActionResult addEditWorkProgress(string FormCommand)
        {
            newWork obj = new Models.newWork();
            if (FormCommand.Contains("EditWorkProgress"))
            {
                obj.workId = long.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "UpdateWorkProgress";

                }
                else
                {
                    return RedirectToAction("workForTender");
                }
            }

            else
            {
                return RedirectToAction("workForTender");
            }
            TempData["obj"] = obj;
            return RedirectToAction("UpdateWorkProgress");
        }
        public ActionResult UpdateWorkProgress()
        {
            TempData["menuId"] = "workForTender";
            newWork obj = new newWork();
            if (TempData["obj"] != null)
            {
                obj.optMode = "UpdateWorkProgress";
                obj = (newWork)TempData["obj"];
            }
            //else
            //{
            //    return RedirectToAction("workForTender");

            //}
            if (obj.guidDetail == null)
            {
                obj.guidDetail = Guid.NewGuid().ToString();
            }
            return View(obj);
        }

        public ActionResult UpdateFirstInstallmentByHQ()
        {
            TempData["menuId"] = "allotFirstInstallment";
            newWork obj = new newWork();
            if (TempData["obj"] != null)
            {
                obj.optMode = "allotFirstInstallment";
                obj = (newWork)TempData["obj"];
            }
            //else
            //{
            //    return RedirectToAction("allotFirstInstallment");

            //}
            if (obj.guidDetail == null)
            {
                obj.guidDetail = Guid.NewGuid().ToString();
            }
            return View(obj);
        }
        [HttpPost]
        public JsonResult workMasterSave(newWork obj)
        {
            string msg = "";
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.ipAddress = getIpAddress();
            obj.mcAddress = getMcAddress();
            obj.createdBy = getCreatedBy();

            if (obj.optMode == "billGenerationFirstAllotmentByIDA")
            {

                decimal grossAmt = 0, dedTotal = 0;
                koshagarLogin objLogin = new koshagarLogin();
                objLogin = koshagarHelper.GetAuthTokenAsync();
                string token =  objLogin.TOKEN.ToString();
                koshagarLog log = new koshagarLog();
                log.inputJson = "Login billGenerationFirstAllotmentByIDA";
                log.outputJson = token;
                log.ddoCode = getDdoCode();
                log.treaCode = getTreaCode();
                log.createdBy = getCreatedBy();
                log.ipAddress = getIpAddress();
                log.mcAddress = getMcAddress();
                log.save(out msg);

                if (token != null)
                {
                    BillRequestModel billRequestModel = new BillRequestModel();
                    BeneficiaryData beneficiaryData = new BeneficiaryData();
                    DeductionData dedData = new DeductionData();
                    BeneficiaryResponse response = new BeneficiaryResponse();
                    billRequestModel.benData = new List<BeneficiaryData>();
                    billRequestModel.deductionData = new List<DeductionData>();
                    string i = obj.workDetails;
                    string workDetails = "";
                    string[] parts = i.Split('|');

                    // Iterate through each part
                    foreach (string part in parts)
                    {
                        if (part != "")
                        {
                            // Split each part by the underscore character '_'
                            string[] values = part.Split('_');

                            // Assign to variables
                            string firstValue = values[0];
                            string amount = values[1];
                            string workId = values[2];
                            if (firstValue != null && firstValue != "0")
                            {
                                grossAmt = grossAmt + Convert.ToDecimal(amount);
                                newWork objNewWork = new newWork();
                                objNewWork.workId = Convert.ToInt32(workId);
                                objNewWork.optMode = "getIAByWorkId";
                                DataTable dt = new DataTable();
                                dt = objNewWork.getBeneficiaryByWorkId();
                                if (dt.Rows.Count > 0)
                                {
                                    if (Convert.ToDecimal(amount) <= Convert.ToDecimal(dt.Rows[0]["proposedAmountByHQ"].ToString()))
                                    {
                                        var a = Convert.ToBoolean(dt.Rows[0]["isPla"].ToString());

                                        if (!Convert.ToBoolean(dt.Rows[0]["isPla"].ToString()))
                                        {
                                            if (dt.Rows[0]["benfId"].ToString() != "")
                                            {

                                                beneficiaryData = new BeneficiaryData();
                                                beneficiaryData.benfId = dt.Rows[0]["iaId"].ToString();
                                                beneficiaryData.benfIfsc = dt.Rows[0]["bankIfsc"].ToString();
                                                beneficiaryData.benfAmt = amount;
                                                beneficiaryData.benfAcct = dt.Rows[0]["bankAccountNo"].ToString();
                                                billRequestModel.benData.Add(beneficiaryData);
                                                billRequestModel.deductionData = null;
                                            }
                                            else
                                            {
                                                return new JsonResult
                                                {
                                                    Data = "Beneficiary Details not found, check again or Beneficiary not approved on DDO Portal " + workId + "|",
                                                    JsonRequestBehavior = JsonRequestBehavior.AllowGet
                                                };

                                            }
                                        }
                                        else
                                        {
                                            billRequestModel.benData = null;
                                            dedData = new DeductionData();
                                            dedTotal = dedTotal + Convert.ToDecimal(amount);
                                            dedData.transferTo = dt.Rows[0]["ttCode"].ToString();
                                            dedData.masterDetail = dt.Rows[0]["plaCode"].ToString();
                                            dedData.headCode = dt.Rows[0]["headCode"].ToString();
                                            dedData.dedAmt = amount;
                                            billRequestModel.deductionData.Add(dedData);

                                        }
                                        workDetails = workDetails + "|" + workId + "_" + "requestId" + "_" + "response" + "_" + "batchId" + "_" + amount.ToString() + "_" + dt.Rows[0]["iaId"].ToString() + "_" + dt.Rows[0]["bankIfsc"].ToString() + "_" + dt.Rows[0]["bankAccountNo"].ToString();

                                    }
                                    else
                                    {
                                        return new JsonResult
                                        {
                                            Data = "First Installment Amount " + amount + "  should be less than " + dt.Rows[0]["proposedAmountByHQ"].ToString() + " (Sanction Amount) for workId " + workId + "|",
                                            JsonRequestBehavior = JsonRequestBehavior.AllowGet
                                        };

                                    }

                                }
                                else
                                {
                                    return new JsonResult
                                    {
                                        Data = "Beneficiary Details not found kindly check again or Beneficiary not approved on DDO Portal|",
                                        JsonRequestBehavior = JsonRequestBehavior.AllowGet
                                    };

                                }
                            }


                        }

                        // Output the result

                    }


                    billRequestModel.ddoCode = getDdoCode();
                    billRequestModel.treaCode = getTreaCode();
                    billRequestModel.grossAmt = grossAmt.ToString();
                    billRequestModel.schemeCode = getSchemeCode();//ConfigurationManager.AppSettings["schemecode"];
                    billRequestModel.dedTotal = dedTotal.ToString();
                    billRequestModel.remark = null;
                    billRequestModel.requestId = koshagarHelper.GenerateUniqueId();

                    response = koshagarHelper.uploadBill(billRequestModel);
                    koshagarLog log1 = new koshagarLog();
                    log1.inputJson = response.inputJson;
                    log1.outputJson = response.responseAPI;
                    log1.ddoCode = getDdoCode();
                    log1.treaCode = getTreaCode();
                    log1.createdBy = getCreatedBy();
                    log1.ipAddress = getIpAddress();
                    log1.mcAddress = getMcAddress();
                    log1.save(out msg);


                    workDetails = workDetails.Replace("requestId", billRequestModel.requestId).Replace("response", response.RESPONSE).Replace("batchId", response.BATCHID);
                    obj.batchId = response.BATCHID;
                    obj.responseCode = response.STATUS;
                    obj.requestId = billRequestModel.requestId;
                    obj.descriptionMsg = response.DESC;
                    obj.response = response.RESPONSE;
                    obj.workDetails = workDetails;
                    obj.remark = response.RESPONSE + "|" + response.DESC;
                }

            }
            else if (obj.optMode == "returnbillGenerationFirstAllotmentByIDA")
            {

                decimal grossAmt = 0, dedTotal = 0;
                string tokenNo = null;
                koshagarLogin objLogin = new koshagarLogin();
                objLogin = koshagarHelper.GetAuthTokenAsync();
                string token = objLogin.TOKEN.ToString();
                koshagarLog log = new koshagarLog();
                log.inputJson = "Login returnBillGenerationByIDA";
                log.outputJson = token;
                log.ddoCode = getDdoCode();
                log.treaCode = getTreaCode();
                log.createdBy = getCreatedBy();
                log.ipAddress = getIpAddress();
                log.mcAddress = getMcAddress();
                log.save(out msg);
                if (token != null)
                {
                    RetrunBillRequestModel billRequestModel = new RetrunBillRequestModel();
                    BeneficiaryData beneficiaryData = new BeneficiaryData();
                    DeductionData dedData = new DeductionData();
                    BeneficiaryResponse response = new BeneficiaryResponse();
                    billRequestModel.benData = new List<BeneficiaryData>();
                    billRequestModel.deductionData = new List<DeductionData>();
                    string i = obj.workDetails;
                    string workDetails = "";
                    string[] parts = i.Split('|');

                    // Iterate through each part
                    foreach (string part in parts)
                    {
                        if (part != "")
                        {
                            // Split each part by the underscore character '_'
                            string[] values = part.Split('_');

                            // Assign to variables
                            string firstValue = values[0];
                            string amount = values[1];
                            string workId = values[2];
                            if (firstValue != null && firstValue != "0")
                            {
                                grossAmt = grossAmt + Convert.ToDecimal(amount);
                                newWork objNewWork = new newWork();
                                objNewWork.workId = Convert.ToInt32(workId);
                                objNewWork.optMode = "getIAByWorkId";
                                DataTable dt = new DataTable();
                                dt = objNewWork.getBeneficiaryByWorkId();
                                if (dt.Rows.Count > 0)
                                {
                                    if (Convert.ToDecimal(amount) <= Convert.ToDecimal(dt.Rows[0]["proposedAmountByHQ"].ToString()))
                                    {
                                        var a = Convert.ToBoolean(dt.Rows[0]["isPla"].ToString());

                                        if (!Convert.ToBoolean(dt.Rows[0]["isPla"].ToString()))
                                        {
                                            if (dt.Rows[0]["benfId"].ToString() != "")
                                            {

                                                beneficiaryData = new BeneficiaryData();
                                                beneficiaryData.benfId = dt.Rows[0]["iaId"].ToString();
                                                beneficiaryData.benfIfsc = dt.Rows[0]["bankIfsc"].ToString();
                                                beneficiaryData.benfAmt = amount;
                                                beneficiaryData.benfAcct = dt.Rows[0]["bankAccountNo"].ToString();
                                                billRequestModel.benData.Add(beneficiaryData);
                                                billRequestModel.deductionData = null;
                                                tokenNo = dt.Rows[0]["token"].ToString();
                                            }
                                            else
                                            {
                                                return new JsonResult
                                                {
                                                    Data = "Beneficiary Details not found, check again or Beneficiary not approved on DDO Portal " + workId + "|",
                                                    JsonRequestBehavior = JsonRequestBehavior.AllowGet
                                                };

                                            }
                                        }
                                        else
                                        {
                                            billRequestModel.benData = null;
                                            dedData = new DeductionData();
                                            dedTotal = dedTotal + Convert.ToDecimal(amount);
                                            dedData.transferTo = dt.Rows[0]["ttCode"].ToString();
                                            dedData.masterDetail = dt.Rows[0]["plaCode"].ToString();
                                            dedData.headCode = dt.Rows[0]["headCode"].ToString();
                                            dedData.dedAmt = amount;
                                            billRequestModel.deductionData.Add(dedData);

                                            tokenNo = dt.Rows[0]["token"].ToString();

                                        }
                                        workDetails = workDetails + "|" + workId + "_" + "requestId" + "_" + "response" + "_" + "batchId" + "_" + amount.ToString() + "_" + dt.Rows[0]["iaId"].ToString() + "_" + dt.Rows[0]["bankIfsc"].ToString() + "_" + dt.Rows[0]["bankAccountNo"].ToString();

                                    }
                                    else
                                    {
                                        return new JsonResult
                                        {
                                            Data = "First Installment Amount " + amount + "  should be less than " + dt.Rows[0]["proposedAmountByHQ"].ToString() + " (Sanction Amount) for workId " + workId + "|",
                                            JsonRequestBehavior = JsonRequestBehavior.AllowGet
                                        };

                                    }

                                }
                                else
                                {
                                    return new JsonResult
                                    {
                                        Data = "Beneficiary Details not found kindly check again or Beneficiary not approved on DDO Portal|",
                                        JsonRequestBehavior = JsonRequestBehavior.AllowGet
                                    };

                                }
                            }


                        }

                        // Output the result

                    }
                    billRequestModel.pmtType = "OTHERS";
                    billRequestModel.billType = "105";
                    billRequestModel.treaCode = getTreaCode();
                    billRequestModel.ddoCode = getDdoCode();
                    billRequestModel.votedChargeType = "V";
                    billRequestModel.grantNo = "PAC";
                    billRequestModel.headCode = "8670001040200";
                    billRequestModel.sourceCode = "2";
                    billRequestModel.sectorCode = "1";
                    billRequestModel.billCat = "T";
                    billRequestModel.advContBill = "N";
                    billRequestModel.objectCode = "00";
                    billRequestModel.grossAmt = grossAmt.ToString();
                    //billRequestModel.schemeCode = getSchemeCode();//ConfigurationManager.AppSettings["schemecode"];
                    billRequestModel.dedTotal = dedTotal.ToString();
                    billRequestModel.remark = tokenNo;
                    billRequestModel.requestId = koshagarHelper.GenerateUniqueId();

                    response = koshagarHelper.uploadReturnBill(billRequestModel);
                    koshagarLog log1 = new koshagarLog();
                    log1.inputJson = response.inputJson;
                    log1.outputJson = response.responseAPI;
                    log1.ddoCode = getDdoCode();
                    log1.treaCode = getTreaCode();
                    log1.createdBy = getCreatedBy();
                    log1.ipAddress = getIpAddress();
                    log1.mcAddress = getMcAddress();
                    log1.save(out msg);
                    workDetails = workDetails.Replace("requestId", billRequestModel.requestId).Replace("response", response.RESPONSE).Replace("batchId", response.BATCHID);
                    obj.batchId = response.BATCHID;
                    obj.responseCode = response.STATUS;
                    obj.requestId = billRequestModel.requestId;
                    obj.descriptionMsg = response.DESC;
                    obj.response = response.RESPONSE;
                    obj.workDetails = workDetails;
                    obj.remark = response.RESPONSE + "|" + response.DESC;
                }

            }
            else if (obj.optMode == "billGenerationSecondAllotmentByIDA")
            {

                decimal grossAmt = 0, dedTotal = 0;
                koshagarLogin objLogin = new koshagarLogin();
                objLogin = koshagarHelper.GetAuthTokenAsync();
                string token = objLogin.TOKEN.ToString();
                koshagarLog log = new koshagarLog();
                log.inputJson = "Login billGenerationSecondAllotmentByIDA";
                log.outputJson = token;
                log.ddoCode = getDdoCode();
                log.treaCode = getTreaCode();
                log.createdBy = getCreatedBy();
                log.ipAddress = getIpAddress();
                log.mcAddress = getMcAddress();
                log.save(out msg);
                if (token != null)
                {
                    BillRequestModel billRequestModel = new BillRequestModel();
                    BeneficiaryData beneficiaryData = new BeneficiaryData();
                    DeductionData dedData = new DeductionData();
                    BeneficiaryResponse response = new BeneficiaryResponse();
                    billRequestModel.benData = new List<BeneficiaryData>();
                    billRequestModel.deductionData = new List<DeductionData>();
                    string i = obj.workDetails;
                    string workDetails = "";
                    string[] parts = i.Split('|');

                    // Iterate through each part
                    foreach (string part in parts)
                    {
                        if (part != "")
                        {
                            // Split each part by the underscore character '_'
                            string[] values = part.Split('_');

                            // Assign to variables
                            string firstValue = values[0];
                            string amount = values[1];
                            string workId = values[2];
                            if (firstValue != null && firstValue != "0")
                            {
                                grossAmt = grossAmt + Convert.ToDecimal(amount);
                                newWork objNewWork = new newWork();
                                objNewWork.workId = Convert.ToInt32(workId);
                                objNewWork.optMode = "getIAByWorkId";
                                DataTable dt = new DataTable();
                                dt = objNewWork.getBeneficiaryByWorkId();
                                if (dt.Rows.Count > 0)
                                {
                                    if (Convert.ToDecimal(amount) <= Convert.ToDecimal(dt.Rows[0]["remainingAmount"].ToString()))
                                    {
                                        var a = Convert.ToBoolean(dt.Rows[0]["isPla"].ToString());

                                        if (!Convert.ToBoolean(dt.Rows[0]["isPla"].ToString()))
                                        {
                                            if (dt.Rows[0]["benfId"].ToString() != "")
                                            {

                                                beneficiaryData = new BeneficiaryData();
                                                beneficiaryData.benfId = dt.Rows[0]["iaId"].ToString();
                                                beneficiaryData.benfIfsc = dt.Rows[0]["bankIfsc"].ToString();
                                                beneficiaryData.benfAmt = amount;
                                                beneficiaryData.benfAcct = dt.Rows[0]["bankAccountNo"].ToString();
                                                billRequestModel.benData.Add(beneficiaryData);
                                                billRequestModel.deductionData = null;
                                            }
                                            else
                                            {
                                                return new JsonResult
                                                {
                                                    Data = "Beneficiary Details not found, check again or Beneficiary not approved on DDO Portal " + workId + "|",
                                                    JsonRequestBehavior = JsonRequestBehavior.AllowGet
                                                };

                                            }
                                        }
                                        else
                                        {
                                            billRequestModel.benData = null;
                                            dedData = new DeductionData();
                                            dedTotal = dedTotal + Convert.ToDecimal(amount);
                                            dedData.transferTo = dt.Rows[0]["ttCode"].ToString();
                                            dedData.masterDetail = dt.Rows[0]["plaCode"].ToString();
                                            dedData.headCode = dt.Rows[0]["headCode"].ToString();
                                            dedData.dedAmt = amount;
                                            billRequestModel.deductionData.Add(dedData);

                                        }
                                        workDetails = workDetails + "|" + workId + "_" + "requestId" + "_" + "response" + "_" + "batchId" + "_" + amount.ToString() + "_" + dt.Rows[0]["iaId"].ToString() + "_" + dt.Rows[0]["bankIfsc"].ToString() + "_" + dt.Rows[0]["bankAccountNo"].ToString();

                                    }
                                    else
                                    {
                                        return new JsonResult
                                        {
                                            Data = "First Installment Amount " + amount + "  should be less than " + dt.Rows[0]["proposedAmountByHQ"].ToString() + " (Sanction Amount) for workId " + workId + "|",
                                            JsonRequestBehavior = JsonRequestBehavior.AllowGet
                                        };

                                    }

                                }
                                else
                                {
                                    return new JsonResult
                                    {
                                        Data = "Beneficiary Details not found kindly check again or Beneficiary not approved on DDO Portal|",
                                        JsonRequestBehavior = JsonRequestBehavior.AllowGet
                                    };

                                }
                            }


                        }

                        // Output the result

                    }


                    billRequestModel.ddoCode = getDdoCode();
                    billRequestModel.treaCode = getTreaCode();
                    billRequestModel.grossAmt = grossAmt.ToString();
                    billRequestModel.schemeCode = getSchemeCode();//ConfigurationManager.AppSettings["schemecode"];
                    billRequestModel.dedTotal = dedTotal.ToString();
                    billRequestModel.remark = null;
                    billRequestModel.requestId = koshagarHelper.GenerateUniqueId();

                    response = koshagarHelper.uploadBill(billRequestModel);
                    koshagarLog log1 = new koshagarLog();
                    log1.inputJson = response.inputJson;
                    log1.outputJson = response.responseAPI;
                    log1.ddoCode = getDdoCode();
                    log1.treaCode = getTreaCode();
                    log1.createdBy = getCreatedBy();
                    log1.ipAddress = getIpAddress();
                    log1.mcAddress = getMcAddress();
                    log1.save(out msg);


                    workDetails = workDetails.Replace("requestId", billRequestModel.requestId).Replace("response", response.RESPONSE).Replace("batchId", response.BATCHID);
                    obj.batchId = response.BATCHID;
                    obj.responseCode = response.STATUS;
                    obj.requestId = billRequestModel.requestId;
                    obj.descriptionMsg = response.DESC;
                    obj.response = response.RESPONSE;
                    obj.workDetails = workDetails;
                    obj.remark = response.RESPONSE + "|" + response.DESC;
                }

            }
            else if (obj.optMode == "returnbillGenerationSecondAllotmentByIDA")
            {

                decimal grossAmt = 0, dedTotal = 0;
                string tokenNo = null;
                koshagarLogin objLogin = new koshagarLogin();
                objLogin = koshagarHelper.GetAuthTokenAsync();
                string token = objLogin.TOKEN.ToString();
                koshagarLog log = new koshagarLog();
                log.inputJson = "Login returnSecondBillGenerationByIDA";
                log.outputJson = token;
                log.ddoCode = getDdoCode();
                log.treaCode = getTreaCode();
                log.createdBy = getCreatedBy();
                log.ipAddress = getIpAddress();
                log.mcAddress = getMcAddress();
                log.save(out msg);
                if (token != null)
                {
                    RetrunBillRequestModel billRequestModel = new RetrunBillRequestModel();
                    BeneficiaryData beneficiaryData = new BeneficiaryData();
                    DeductionData dedData = new DeductionData();
                    BeneficiaryResponse response = new BeneficiaryResponse();
                    billRequestModel.benData = new List<BeneficiaryData>();
                    billRequestModel.deductionData = new List<DeductionData>();
                    string i = obj.workDetails;
                    string workDetails = "";
                    string[] parts = i.Split('|');

                    // Iterate through each part
                    foreach (string part in parts)
                    {
                        if (part != "")
                        {
                            // Split each part by the underscore character '_'
                            string[] values = part.Split('_');

                            // Assign to variables
                            string firstValue = values[0];
                            string amount = values[1];
                            string workId = values[2];
                            if (firstValue != null && firstValue != "0")
                            {
                                grossAmt = grossAmt + Convert.ToDecimal(amount);
                                newWork objNewWork = new newWork();
                                objNewWork.workId = Convert.ToInt32(workId);
                                objNewWork.optMode = "getIAByWorkId";
                                DataTable dt = new DataTable();
                                dt = objNewWork.getBeneficiaryByWorkId();
                                if (dt.Rows.Count > 0)
                                {
                                    if (Convert.ToDecimal(amount) <= Convert.ToDecimal(dt.Rows[0]["proposedAmountByHQ"].ToString()))
                                    {
                                        var a = Convert.ToBoolean(dt.Rows[0]["isPla"].ToString());

                                        if (!Convert.ToBoolean(dt.Rows[0]["isPla"].ToString()))
                                        {
                                            if (dt.Rows[0]["benfId"].ToString() != "")
                                            {

                                                beneficiaryData = new BeneficiaryData();
                                                beneficiaryData.benfId = dt.Rows[0]["iaId"].ToString();
                                                beneficiaryData.benfIfsc = dt.Rows[0]["bankIfsc"].ToString();
                                                beneficiaryData.benfAmt = amount;
                                                beneficiaryData.benfAcct = dt.Rows[0]["bankAccountNo"].ToString();
                                                billRequestModel.benData.Add(beneficiaryData);
                                                billRequestModel.deductionData = null;
                                                tokenNo = dt.Rows[0]["Secondtoken"].ToString();
                                            }
                                            else
                                            {
                                                return new JsonResult
                                                {
                                                    Data = "Beneficiary Details not found, check again or Beneficiary not approved on DDO Portal " + workId + "|",
                                                    JsonRequestBehavior = JsonRequestBehavior.AllowGet
                                                };

                                            }
                                        }
                                        else
                                        {
                                            billRequestModel.benData = null;
                                            dedData = new DeductionData();
                                            dedTotal = dedTotal + Convert.ToDecimal(amount);
                                            dedData.transferTo = dt.Rows[0]["ttCode"].ToString();
                                            dedData.masterDetail = dt.Rows[0]["plaCode"].ToString();
                                            dedData.headCode = dt.Rows[0]["headCode"].ToString();
                                            dedData.dedAmt = amount;
                                            billRequestModel.deductionData.Add(dedData);

                                            tokenNo = dt.Rows[0]["token"].ToString();

                                        }
                                        workDetails = workDetails + "|" + workId + "_" + "requestId" + "_" + "response" + "_" + "batchId" + "_" + amount.ToString() + "_" + dt.Rows[0]["iaId"].ToString() + "_" + dt.Rows[0]["bankIfsc"].ToString() + "_" + dt.Rows[0]["bankAccountNo"].ToString();

                                    }
                                    else
                                    {
                                        return new JsonResult
                                        {
                                            Data = "First Installment Amount " + amount + "  should be less than " + dt.Rows[0]["proposedAmountByHQ"].ToString() + " (Sanction Amount) for workId " + workId + "|",
                                            JsonRequestBehavior = JsonRequestBehavior.AllowGet
                                        };

                                    }

                                }
                                else
                                {
                                    return new JsonResult
                                    {
                                        Data = "Beneficiary Details not found kindly check again or Beneficiary not approved on DDO Portal|",
                                        JsonRequestBehavior = JsonRequestBehavior.AllowGet
                                    };

                                }
                            }


                        }

                        // Output the result

                    }
                    billRequestModel.pmtType = "OTHERS";
                    billRequestModel.billType = "105";
                    billRequestModel.treaCode = getTreaCode();
                    billRequestModel.ddoCode = getDdoCode();
                    billRequestModel.votedChargeType = "V";
                    billRequestModel.grantNo = "PAC";
                    billRequestModel.headCode = "8670001040200";
                    billRequestModel.sourceCode = "2";
                    billRequestModel.sectorCode = "1";
                    billRequestModel.billCat = "T";
                    billRequestModel.advContBill = "N";
                    billRequestModel.objectCode = "00";
                    billRequestModel.grossAmt = grossAmt.ToString();
                    //billRequestModel.schemeCode = getSchemeCode();//ConfigurationManager.AppSettings["schemecode"];
                    billRequestModel.dedTotal = dedTotal.ToString();
                    billRequestModel.remark = tokenNo;
                    billRequestModel.requestId = koshagarHelper.GenerateUniqueId();

                    response = koshagarHelper.uploadReturnBill(billRequestModel);
                    koshagarLog log1 = new koshagarLog();
                    log1.inputJson = response.inputJson;
                    log1.outputJson = response.responseAPI;
                    log1.ddoCode = getDdoCode();
                    log1.treaCode = getTreaCode();
                    log1.createdBy = getCreatedBy();
                    log1.ipAddress = getIpAddress();
                    log1.mcAddress = getMcAddress();
                    log1.save(out msg);
                    workDetails = workDetails.Replace("requestId", billRequestModel.requestId).Replace("response", response.RESPONSE).Replace("batchId", response.BATCHID);
                    obj.batchId = response.BATCHID;
                    obj.responseCode = response.STATUS;
                    obj.requestId = billRequestModel.requestId;
                    obj.descriptionMsg = response.DESC;
                    obj.response = response.RESPONSE;
                    obj.workDetails = workDetails;
                    obj.remark = response.RESPONSE + "|" + response.DESC;
                }

            }
            else if (obj.optMode == "CheckBillOnKoshagar")
            {
                BeneficiaryResponse beneficiaryResponse = new BeneficiaryResponse();
                obj.optMode = "CheckBillOnKoshagar";
                koshagarLogin objLogin = new koshagarLogin();
                objLogin = koshagarHelper.GetAuthTokenAsync();
                string token = objLogin.TOKEN.ToString();
                koshagarLog log = new koshagarLog();
                log.inputJson = "Login CheckBillOnKoshagar";
                log.outputJson = token;
                log.ddoCode = getDdoCode();
                log.treaCode = getTreaCode();
                log.createdBy = getCreatedBy();
                log.ipAddress = getIpAddress();
                log.mcAddress = getMcAddress();
                log.save(out msg);
                if (token != null)
                {
                    BeneficiaryMasterForGetStatus beneficiaryMaster = new BeneficiaryMasterForGetStatus();
                    beneficiaryMaster.ddoCode = getDdoCode();
                    beneficiaryMaster.treaCode = getTreaCode();
                    beneficiaryMaster.batchId = obj.batchId;
                    beneficiaryResponse = koshagarHelper.checkBillStatus(beneficiaryMaster);
                    koshagarLog log1 = new koshagarLog();
                    log1.inputJson = beneficiaryResponse.inputJson;
                    log1.outputJson = beneficiaryResponse.responseAPI;
                    log1.ddoCode = getDdoCode();
                    log1.treaCode = getTreaCode();
                    log1.createdBy = getCreatedBy();
                    log1.ipAddress = getIpAddress();
                    log1.mcAddress = getMcAddress();
                    log1.save(out msg);
                    if (beneficiaryResponse.RESPONSE == "S")
                        obj.responseCode = beneficiaryResponse.STATUS;

                    obj.remark = beneficiaryResponse.responseAPI;
                }
            }
            else if (obj.optMode == "CheckSecondBillOnKoshagar")
            {
                BeneficiaryResponse beneficiaryResponse = new BeneficiaryResponse();
                obj.optMode = "CheckSecondBillOnKoshagar";
                koshagarLogin objLogin = new koshagarLogin();
                objLogin = koshagarHelper.GetAuthTokenAsync();
                string token = objLogin.TOKEN.ToString();
                koshagarLog log = new koshagarLog();
                log.inputJson = "Login CheckSecondBillOnKoshagar";
                log.outputJson = token;
                log.ddoCode = getDdoCode();
                log.treaCode = getTreaCode();
                log.createdBy = getCreatedBy();
                log.ipAddress = getIpAddress();
                log.mcAddress = getMcAddress();
                log.save(out msg);
                if (token != null)
                {
                    BeneficiaryMasterForGetStatus beneficiaryMaster = new BeneficiaryMasterForGetStatus();
                    beneficiaryMaster.ddoCode = getDdoCode();
                    beneficiaryMaster.treaCode = getTreaCode();
                    beneficiaryMaster.batchId = obj.batchId;
                    beneficiaryResponse = koshagarHelper.checkBillStatus(beneficiaryMaster);
                    koshagarLog log1 = new koshagarLog();
                    log1.inputJson = beneficiaryResponse.inputJson;
                    log1.outputJson = beneficiaryResponse.responseAPI;
                    log1.ddoCode = getDdoCode();
                    log1.treaCode = getTreaCode();
                    log1.createdBy = getCreatedBy();
                    log1.ipAddress = getIpAddress();
                    log1.mcAddress = getMcAddress();
                    log1.save(out msg);
                    if (beneficiaryResponse.RESPONSE == "S")
                        obj.responseCode = beneficiaryResponse.STATUS;

                    obj.remark = beneficiaryResponse.responseAPI;
                }
            }
           
            else if (obj.optMode == "checkBillResponse")
            {
                billResponse billResponses = new billResponse();

                obj.optMode = "checkBillResponse";
                koshagarLogin objLogin = new koshagarLogin();
                objLogin = koshagarHelper.GetAuthTokenAsync();
                string token = objLogin.TOKEN.ToString();
                koshagarLog log = new koshagarLog();
                log.inputJson = "Login checkBillResponse";
                log.outputJson = token;
                log.ddoCode = getDdoCode();
                log.treaCode = getTreaCode();
                log.createdBy = getCreatedBy();
                log.ipAddress = getIpAddress();
                log.mcAddress = getMcAddress();
                log.save(out msg);
                if (token != null)
                {
                    BeneficiaryMasterForGetStatus beneficiaryMaster = new BeneficiaryMasterForGetStatus();
                    beneficiaryMaster.ddoCode = getDdoCode();
                    beneficiaryMaster.treaCode = getTreaCode();
                    beneficiaryMaster.batchId = obj.batchId;
                    billResponses = koshagarHelper.checkBillResponse(beneficiaryMaster);
                    koshagarLog log1 = new koshagarLog();
                    log1.inputJson = billResponses.inputJson;
                    log1.outputJson = billResponses.responseAPI;
                    log1.ddoCode = getDdoCode();
                    log1.treaCode = getTreaCode();
                    log1.createdBy = getCreatedBy();
                    log1.ipAddress = getIpAddress();
                    log1.mcAddress = getMcAddress();
                    log1.save(out msg);
                    if (billResponses.RESPONSE == "S")
                    {
                        obj.response = billResponses.RESPONSE;
                        foreach (var resFile in billResponses.RESFILE)
                        {
                            // Access the billId for each RESFILE object
                            string billId = resFile.billId;
                            obj.billId = billId;
                        }
                    }

                    obj.remark = billResponses.responseAPI;
                }
            }
            else if (obj.optMode == "checkSecondBillResponse")
            {
                billResponse billResponses = new billResponse();

                obj.optMode = "checkSecondBillResponse";
                koshagarLogin objLogin = new koshagarLogin();
                objLogin = koshagarHelper.GetAuthTokenAsync();
                string token = objLogin.TOKEN.ToString();
                koshagarLog log = new koshagarLog();
                log.inputJson = "Login checkSecondBillResponse";
                log.outputJson = token;
                log.ddoCode = getDdoCode();
                log.treaCode = getTreaCode();
                log.createdBy = getCreatedBy();
                log.ipAddress = getIpAddress();
                log.mcAddress = getMcAddress();
                log.save(out msg);
                if (token != null)
                {
                    BeneficiaryMasterForGetStatus beneficiaryMaster = new BeneficiaryMasterForGetStatus();
                    beneficiaryMaster.ddoCode = getDdoCode();
                    beneficiaryMaster.treaCode = getTreaCode();
                    beneficiaryMaster.batchId = obj.batchId;
                    billResponses = koshagarHelper.checkBillResponse(beneficiaryMaster);
                    koshagarLog log1 = new koshagarLog();
                    log1.inputJson = billResponses.inputJson;
                    log1.outputJson = billResponses.responseAPI;
                    log1.ddoCode = getDdoCode();
                    log1.treaCode = getTreaCode();
                    log1.createdBy = getCreatedBy();
                    log1.ipAddress = getIpAddress();
                    log1.mcAddress = getMcAddress();
                    log1.save(out msg);
                    if (billResponses.RESPONSE == "S")
                    {
                        obj.response = billResponses.RESPONSE;
                        foreach (var resFile in billResponses.RESFILE)
                        {
                            // Access the billId for each RESFILE object
                            string billId = resFile.billId;
                            obj.billId = billId;
                        }
                    }

                    obj.remark = billResponses.responseAPI;
                }
            }
            else if (obj.optMode == "checkBillToken")
            {
                tokenResponse billResponses = new tokenResponse();

                obj.optMode = "checkBillToken";
                koshagarLogin objLogin = new koshagarLogin();
                objLogin = koshagarHelper.GetAuthTokenAsync();
                string token = objLogin.TOKEN.ToString();
                koshagarLog log = new koshagarLog();
                log.inputJson = "Login checkBillToken";
                log.outputJson = token;
                log.ddoCode = getDdoCode();
                log.treaCode = getTreaCode();
                log.createdBy = getCreatedBy();
                log.ipAddress = getIpAddress();
                log.mcAddress = getMcAddress();
                log.save(out msg);
                if (token != null)
                {
                    tokenRequest beneficiaryMaster = new tokenRequest();
                    beneficiaryMaster.ddoCode = getDdoCode();
                    beneficiaryMaster.treaCode = getTreaCode();
                    beneficiaryMaster.billId = obj.billId;
                    beneficiaryMaster.finYr = getFinYear();
                    billResponses = koshagarHelper.checkBillToken(beneficiaryMaster);
                    koshagarLog log1 = new koshagarLog();
                    log1.inputJson = billResponses.inputJson;
                    log1.outputJson = billResponses.responseAPI;
                    log1.ddoCode = getDdoCode();
                    log1.treaCode = getTreaCode();
                    log1.createdBy = getCreatedBy();
                    log1.ipAddress = getIpAddress();
                    log1.mcAddress = getMcAddress();
                    log1.save(out msg);
                    if (billResponses.RESPONSE == "S")
                    {
                        obj.response = billResponses.RESPONSE;
                        obj.token = billResponses.TOKEN;
                    }
                    obj.remark = billResponses.responseAPI;
                }
            }

            else if (obj.optMode == "checkSecondBillToken")
            {
                tokenResponse billResponses = new tokenResponse();

                obj.optMode = "checkSecondBillToken";
                koshagarLogin objLogin = new koshagarLogin();
                objLogin = koshagarHelper.GetAuthTokenAsync();
                string token = objLogin.TOKEN.ToString();
                koshagarLog log = new koshagarLog();
                log.inputJson = "Login checkSecondBillToken";
                log.outputJson = token;
                log.ddoCode = getDdoCode();
                log.treaCode = getTreaCode();
                log.createdBy = getCreatedBy();
                log.ipAddress = getIpAddress();
                log.mcAddress = getMcAddress();
                log.save(out msg);
                if (token != null)
                {
                    tokenRequest beneficiaryMaster = new tokenRequest();
                    beneficiaryMaster.ddoCode = getDdoCode();
                    beneficiaryMaster.treaCode = getTreaCode();
                    beneficiaryMaster.billId = obj.billId;
                    beneficiaryMaster.finYr = getFinYear();
                    billResponses = koshagarHelper.checkBillToken(beneficiaryMaster);
                    koshagarLog log1 = new koshagarLog();
                    log1.inputJson = billResponses.inputJson;
                    log1.outputJson = billResponses.responseAPI;
                    log1.ddoCode = getDdoCode();
                    log1.treaCode = getTreaCode();
                    log1.createdBy = getCreatedBy();
                    log1.ipAddress = getIpAddress();
                    log1.mcAddress = getMcAddress();
                    log1.save(out msg);
                    if (billResponses.RESPONSE == "S")
                    {
                        obj.response = billResponses.RESPONSE;
                        obj.token = billResponses.TOKEN;
                    }
                    obj.remark = billResponses.responseAPI;
                }
            }
            else if (obj.optMode == "confirmBillTransaction")
            {
                paymentResponse billResponses = new paymentResponse();

                obj.optMode = "confirmBillTransaction";
                koshagarLogin objLogin = new koshagarLogin();
                objLogin = koshagarHelper.GetAuthTokenAsync();
                string token = objLogin.TOKEN.ToString();
                koshagarLog log = new koshagarLog();
                log.inputJson = "Login confirmBillTransaction";
                log.outputJson = token;
                log.ddoCode = getDdoCode();
                log.treaCode = getTreaCode();
                log.createdBy = getCreatedBy();
                log.ipAddress = getIpAddress();
                log.mcAddress = getMcAddress();
                log.save(out msg);

                if (token != null)
                {
                    paymentRequest beneficiaryMaster = new paymentRequest();
                    beneficiaryMaster.ddoCode = getDdoCode();
                    beneficiaryMaster.treaCode = getTreaCode();
                    beneficiaryMaster.tokenNo = obj.token;
                    beneficiaryMaster.finYr = getFinYear();
                    koshagarLog logg = new koshagarLog();
                    logg.inputJson = Newtonsoft.Json.JsonConvert.SerializeObject(beneficiaryMaster);
                    logg.outputJson = "before hit API";
                    logg.ddoCode = getDdoCode();
                    logg.treaCode = getTreaCode();
                    logg.createdBy = getCreatedBy();
                    logg.ipAddress = getIpAddress();
                    logg.mcAddress = getMcAddress();
                    logg.save(out msg);

                    billResponses = koshagarHelper.confirmBillTransaction(beneficiaryMaster);
                    koshagarLog log1 = new koshagarLog();
                    log1.inputJson = billResponses.inputJson == "" ? Newtonsoft.Json.JsonConvert.SerializeObject(beneficiaryMaster) : billResponses.inputJson;
                    log1.outputJson = billResponses.responseAPI;
                    log1.ddoCode = getDdoCode();
                    log1.treaCode = getTreaCode();
                    log1.createdBy = getCreatedBy();
                    log1.ipAddress = getIpAddress();
                    log1.mcAddress = getMcAddress();
                    log1.save(out msg);
                    if (billResponses.RESPONSE == "S")
                    {
                        obj.response = billResponses.RESPONSE;
                        foreach (var resFile in billResponses.paydt)
                        {
                            // Access the billId for each RESFILE object
                            obj.utrNo = resFile.utrNo;
                            obj.billId = resFile.billId;

                        }

                    }
                    obj.remark = billResponses.responseAPI;


                }
            }
            else if (obj.optMode == "confirmSecondBillTransaction")
            {
                paymentResponse billResponses = new paymentResponse();

                obj.optMode = "confirmSecondBillTransaction";
                koshagarLogin objLogin = new koshagarLogin();
                objLogin = koshagarHelper.GetAuthTokenAsync();
                string token =  objLogin.TOKEN.ToString();
                koshagarLog log = new koshagarLog();
                log.inputJson = "Login confirmSecondBillTransaction";
                log.outputJson = token;
                log.ddoCode = getDdoCode();
                log.treaCode = getTreaCode();
                log.createdBy = getCreatedBy();
                log.ipAddress = getIpAddress();
                log.mcAddress = getMcAddress();
                log.save(out msg);

                if (token != null)
                {
                    paymentRequest beneficiaryMaster = new paymentRequest();
                    beneficiaryMaster.ddoCode = getDdoCode();
                    beneficiaryMaster.treaCode = getTreaCode();
                    beneficiaryMaster.tokenNo = obj.token;
                    beneficiaryMaster.finYr = getFinYear();
                    koshagarLog logg = new koshagarLog();
                    logg.inputJson = Newtonsoft.Json.JsonConvert.SerializeObject(beneficiaryMaster);
                    logg.outputJson = "before hit API";
                    logg.ddoCode = getDdoCode();
                    logg.treaCode = getTreaCode();
                    logg.createdBy = getCreatedBy();
                    logg.ipAddress = getIpAddress();
                    logg.mcAddress = getMcAddress();
                    logg.save(out msg);

                    billResponses = koshagarHelper.confirmBillTransaction(beneficiaryMaster);
                    koshagarLog log1 = new koshagarLog();
                    log1.inputJson = billResponses.inputJson == "" ? Newtonsoft.Json.JsonConvert.SerializeObject(beneficiaryMaster) : billResponses.inputJson;
                    log1.outputJson = billResponses.responseAPI;
                    log1.ddoCode = getDdoCode();
                    log1.treaCode = getTreaCode();
                    log1.createdBy = getCreatedBy();
                    log1.ipAddress = getIpAddress();
                    log1.mcAddress = getMcAddress();
                    log1.save(out msg);
                    if (billResponses.RESPONSE == "S")
                    {
                        obj.response = billResponses.RESPONSE;
                        foreach (var resFile in billResponses.paydt)
                        {
                            // Access the billId for each RESFILE object
                            obj.utrNo = resFile.utrNo;
                            obj.billId = resFile.billId;

                        }

                    }
                    obj.remark = billResponses.responseAPI;


                }
            }
            obj.save(out msg);
            return new JsonResult
            {
                Data = msg,
                JsonRequestBehavior = JsonRequestBehavior.AllowGet
            };

        }


        #endregion


        #region vendorMaster
        public ActionResult vendorMaster()
        {
            TempData["menuId"] = "vendorMaster";
            return View();
        }

        public ActionResult vendorMasterEdit()
        {
            TempData["menuId"] = "vendorMaster";
            vendorMaster obj = new vendorMaster();
            if (TempData["obj"] != null)
            {
                obj = (vendorMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getVendor(vendorMaster obj)
        {

            obj.optMode = "select";
            obj.createdBy = getCreatedBy();
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public ActionResult addEditVendor(string FormCommand)
        {
            vendorMaster obj = new Models.vendorMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.vendorId = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("vendorMaster");
                }
            }
            else
            {
                return RedirectToAction("vendorMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("vendorMasterEdit");
        }

        [HttpPost]
        public JsonResult vendorMasterSave(vendorMaster obj)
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

        #region iaMaster
        public ActionResult iaMaster()
        {
            TempData["menuId"] = "iaMaster";
            return View();
        }

        public ActionResult iaMasterEdit()
        {
            TempData["menuId"] = "iaMaster";
            iaMaster obj = new iaMaster();
            if (TempData["obj"] != null)
            {
                obj = (iaMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getIA(iaMaster obj)
        {

            obj.optMode = "select";
            obj.createdBy = getCreatedBy();
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public ActionResult addEditIA(string FormCommand)
        {

            iaMaster obj = new Models.iaMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.iaID = int.Parse(FormCommand.Split('_')[1].ToString());

                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "update";

                }
                else
                {
                    return RedirectToAction("iaMaster");
                }
            }

            else
            {
                return RedirectToAction("iaMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("iaMasterEdit");
        }

        [HttpPost]
        public JsonResult iaMasterSave(iaMaster obj)
        {
            string msg = "";
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
                obj.companyId = getCompanyId();
            }
            if (obj.optMode == "Insert")
            {
                string link = WebSecurity.CreateUserAndAccount(obj.UserNamee, obj.Password, new { isActive = true, districtId = obj.districtId, companyId = obj.companyId, projectId = obj.projectId, isCompanyUser = obj.isCompanyUser });
            }
            obj.ipAddress = getIpAddress();
            obj.mcAddress = getMcAddress();
            obj.createdBy = getCreatedBy();
            if (obj.optMode == "SyncToKoshagar")
            {
                BeneficiaryResponse beneficiaryResponse = new BeneficiaryResponse();
                obj.iaID = obj.iaID;
                obj.projectId = getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "SyncToKoshagar";
                    koshagarLogin objLogin = new koshagarLogin();
                    objLogin = koshagarHelper.GetAuthTokenAsync();
                    string token = objLogin.TOKEN.ToString();
                    if (token != null)
                    {
                        BeneficiaryMaster beneficiaryMaster = new BeneficiaryMaster();
                        koshagarLog log = new koshagarLog();

                        BeneficiaryModal beneficiaryModal = new BeneficiaryModal();
                        beneficiaryModal.addr1 = obj.addr1;
                        beneficiaryModal.addr2 = obj.addr2;
                        beneficiaryModal.addr3 = obj.addr3;
                        beneficiaryModal.email = obj.email;
                        if (obj.bankAccountNo.ToString() == "")
                        {
                            return new JsonResult
                            {
                                Data = "Beneficiary Account Details is not proper Kindly update before sync|3",
                                JsonRequestBehavior = JsonRequestBehavior.AllowGet
                            };
                        }
                        beneficiaryModal.benfAccNo = obj.bankAccountNo;
                        beneficiaryModal.deptBenfId = obj.iaID.ToString();
                        beneficiaryModal.benfName = obj.BeneficiaryNameInEnglish;
                        beneficiaryModal.benType = "2";
                        beneficiaryModal.ifsc = obj.bankIfsc;
                        beneficiaryModal.mobile = obj.mobile;
                        beneficiaryMaster.benMast = new List<BeneficiaryModal>();
                        beneficiaryMaster.benMast.Add(beneficiaryModal);
                        beneficiaryMaster.ddoCode = getDdoCode();
                        beneficiaryMaster.treaCode = getTreaCode();
                        beneficiaryMaster.requestId = koshagarHelper.GenerateUniqueId();
                        beneficiaryMaster.verFlag = "N";
                        beneficiaryResponse = koshagarHelper.AddBeneficiary(beneficiaryMaster);

                        log.inputJson = beneficiaryResponse.inputJson;
                        log.outputJson = beneficiaryResponse.responseAPI;
                        log.ddoCode = getDdoCode();
                        log.treaCode = getTreaCode();
                        log.createdBy = getCreatedBy();
                        log.ipAddress = getIpAddress();
                        log.mcAddress = getMcAddress();
                        log.save(out msg);

                        if (beneficiaryResponse.RESPONSE == "S")
                        {
                            obj.batchId = beneficiaryResponse.BATCHID;
                            obj.responseCode = beneficiaryResponse.STATUS;
                            obj.remark = beneficiaryResponse.RESPONSE + "|" + beneficiaryResponse.DESC;
                        }
                        else
                        {
                            //obj.batchId = beneficiaryResponse.BATCHID;
                            obj.responseCode = beneficiaryResponse.STATUS;
                            obj.remark = beneficiaryResponse.RESPONSE + "|" + beneficiaryResponse.responseAPI;

                        }


                    }

                }
            }
            if (obj.optMode == "updateToKoshagar")
            {
                BeneficiaryResponse beneficiaryResponse = new BeneficiaryResponse();
                obj.iaID = obj.iaID;
                obj.projectId = getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "updateToKoshagar";
                    koshagarLogin objLogin = new koshagarLogin();
                    objLogin = koshagarHelper.GetAuthTokenAsync();
                    string token =  objLogin.TOKEN.ToString();
                    koshagarLog log = new koshagarLog();
                    log.inputJson = "Login updateToKoshagar";
                    log.outputJson = token;
                    log.ddoCode = obj.ddoCode;
                    log.treaCode = obj.treaCode;
                    log.createdBy = obj.createdBy;
                    log.ipAddress = getIpAddress();
                    log.mcAddress = getMcAddress();
                    log.save(out msg);
                    if (token != null)
                    {
                        BeneficiaryUpdateMaster beneficiaryMaster = new BeneficiaryUpdateMaster();
                        log = new koshagarLog();

                        BeneficiaryUpdateModal beneficiaryModal = new BeneficiaryUpdateModal();
                        beneficiaryModal.benId = obj.benfId;
                        beneficiaryModal.addr1 = obj.addr1;
                        beneficiaryModal.addr2 = obj.addr2;
                        beneficiaryModal.addr3 = obj.addr3;
                        beneficiaryModal.email = obj.email;
                        if (obj.bankAccountNo.ToString() == "")
                        {
                            return new JsonResult
                            {
                                Data = "Beneficiary Account Details is not proper Kindly update before sync|3",
                                JsonRequestBehavior = JsonRequestBehavior.AllowGet
                            };
                        }
                        beneficiaryModal.benfAccNo = obj.bankAccountNo;                       
                        beneficiaryModal.benfName = obj.BeneficiaryNameInEnglish;                        
                        beneficiaryModal.ifsc = obj.bankIfsc;
                        beneficiaryModal.mobile = obj.mobile;
                        beneficiaryModal.updateFlag = "U";
                        beneficiaryMaster.benUpdates = new List<BeneficiaryUpdateModal>();
                        beneficiaryMaster.benUpdates.Add(beneficiaryModal);
                        beneficiaryMaster.ddoCode = obj.ddoCode;
                        beneficiaryMaster.treaCode = obj.treaCode;
                        beneficiaryMaster.requestId = koshagarHelper.GenerateUniqueId();
                        //beneficiaryMaster.verFlag = "N";
                        
                        beneficiaryResponse = koshagarHelper.updateBeneficiary(beneficiaryMaster);
                         log.inputJson = beneficiaryResponse.inputJson;
                        log.outputJson = beneficiaryResponse.responseAPI;
                        log.ddoCode = obj.ddoCode;
                        log.treaCode = obj.treaCode;
                        log.createdBy = obj.createdBy;
                        log.ipAddress = getIpAddress();
                        log.mcAddress = getMcAddress();
                        log.save(out msg);

                        if (beneficiaryResponse.RESPONSE == "S")
                        {
                            obj.batchId = beneficiaryResponse.BATCHID;
                            obj.responseCode = beneficiaryResponse.STATUS;
                            obj.remark = beneficiaryResponse.RESPONSE + "|" + beneficiaryResponse.DESC;
                        }
                        else
                        {
                            //obj.batchId = beneficiaryResponse.BATCHID;
                            obj.responseCode = beneficiaryResponse.STATUS;
                            obj.remark = beneficiaryResponse.RESPONSE + "|" + beneficiaryResponse.responseAPI;

                        }


                    }

                }
            }
            if (obj.optMode == "CheckIAOnKoshagar")
            {
                BeneficiaryResponse beneficiaryResponse = new BeneficiaryResponse();
                koshagarLog log = new koshagarLog();
                obj.optMode = "CheckIAOnKoshagar";
                koshagarLogin objLogin = new koshagarLogin();
                objLogin = koshagarHelper.GetAuthTokenAsync();
                string token = objLogin.TOKEN.ToString();
                koshagarLog log1 = new koshagarLog();
                log1.inputJson = "Login CheckIAOnKoshagar";
                log1.outputJson = token;
                log1.ddoCode = getDdoCode();
                log1.treaCode = getTreaCode();
                log1.createdBy = getCreatedBy();
                log1.ipAddress = getIpAddress();
                log1.mcAddress = getMcAddress();
                log1.save(out msg);
                if (token != null)
                {
                    BeneficiaryMasterForGetStatus beneficiaryMaster = new BeneficiaryMasterForGetStatus();
                    beneficiaryMaster.ddoCode = getDdoCode();
                    beneficiaryMaster.treaCode = getTreaCode();
                    beneficiaryMaster.batchId = obj.batchId;
                    beneficiaryResponse = koshagarHelper.checkStatusBeneficiary(beneficiaryMaster);
                    log.inputJson = beneficiaryResponse.inputJson;
                    log.outputJson = beneficiaryResponse.responseAPI;
                    log.ddoCode = getDdoCode();
                    log.treaCode = getTreaCode();
                    log.createdBy = getCreatedBy();
                    log.ipAddress = getIpAddress();
                    log.mcAddress = getMcAddress();
                    log.save(out msg);
                    if (beneficiaryResponse.RESPONSE == "S")
                        obj.responseCode = beneficiaryResponse.STATUS;
                    obj.remark = beneficiaryResponse.RESPONSE + "|" + beneficiaryResponse.DESC;
                }


            }
            if (obj.optMode == "ConfirmIAOnKoshagar")
            {
                ResponseModel beneficiaryResponse = new ResponseModel();
                koshagarLog log = new koshagarLog();
                obj.optMode = "ConfirmIAOnKoshagar";
                koshagarLogin objLogin = new koshagarLogin();
                objLogin = koshagarHelper.GetAuthTokenAsync();
                string token = objLogin.TOKEN.ToString();
                koshagarLog log1 = new koshagarLog();
                log1.inputJson = "Login CheckIAOnKoshagar";
                log1.outputJson = token;
                log1.ddoCode = getDdoCode();
                log1.treaCode = getTreaCode();
                log1.createdBy = getCreatedBy();
                log1.ipAddress = getIpAddress();
                log1.mcAddress = getMcAddress();
                log1.save(out msg);
                if (token != null)
                {
                    BeneficiaryMasterForGetStatus beneficiaryMaster = new BeneficiaryMasterForGetStatus();
                    beneficiaryMaster.ddoCode = getDdoCode();
                    beneficiaryMaster.treaCode = getTreaCode();
                    beneficiaryMaster.batchId = obj.batchId;
                    beneficiaryResponse = koshagarHelper.BeneficiaryResponseDownload(beneficiaryMaster);

                    log.inputJson = beneficiaryResponse.inputJson;
                    log.outputJson = beneficiaryResponse.responseAPI;
                    log.ddoCode = getDdoCode();
                    log.treaCode = getTreaCode();
                    log.createdBy = getCreatedBy();
                    log.ipAddress = getIpAddress();
                    log.mcAddress = getMcAddress();
                    log.save(out msg);
                    if (beneficiaryResponse.RESPONSE == "S")
                    {
                        var res = new List<ResFileItem>();
                        res = beneficiaryResponse.RESFILE;
                        foreach (var ord in res)
                        {
                            obj.benfId = ord.benfId;
                            obj.BeneficiaryNameInBank = ord.benfname_bank;
                            if (ord.result == "S" && ord.benfId != null)
                            {
                                obj.isActive = true;
                            }
                            else if (ord.result == "F" && ord.benfId != null)
                            {
                                obj.isActive = true;
                            }
                            else
                            {
                                obj.isActive = false;
                            }
                            obj.remark = beneficiaryResponse.RESPONSE + "|" + ord.cause + "|";
                        }
                    }

                }


            }
            obj.save(out msg);
            return new JsonResult
            {
                Data = msg,
                JsonRequestBehavior = JsonRequestBehavior.AllowGet
            };
        }


        #endregion

        #region Proposed Work
        public ActionResult newProposedWork()
        {
            TempData["menuId"] = "newProposedWork";
            return View();
        }
        public ActionResult newProposedWorkEdit()
        {
            newWork obj = new newWork();
            if (TempData["obj"] != null)
            {
                obj = (newWork)TempData["obj"];
            }
            else
            {
                obj.optMode = "insertProposedWork";
            }
            return View(obj);
        }
        public string getProposedWork(newWork obj)
        {
            if (obj.optMode == null)
            {
                obj.optMode = "selectProposedWork";
            }
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }
        public string selectWorkForDPRApproval(newWork obj)
        {
            if (obj.optMode == "")
            {
                obj.optMode = "selectWorkForDPRApproval";
            }
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        public string selectWorkForSecondInstallment(newWork obj)
        {
            if (obj.optMode == "")
            {
                obj.optMode = "selectWorkForSecondInstallment";
            }
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }
        public string selectWorkForSecondInstallmentBillGeneration(newWork obj)
        {
            if (obj.optMode == "")
            {
                obj.optMode = "selectWorkForSecondInstallmentBillGeneration";
            }
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        public string selectWorkForSecondInstallmentBillStatus(newWork obj)
        {
            if (obj.optMode == "")
            {
                obj.optMode = "selectWorkForSecondInstallmentBillStatus";
            }
            if (obj.projectId <= 0)
            {
                obj.projectId = getProjectId();
            }
            obj.createdBy = getCreatedBy();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }



        [HttpPost]
        public ActionResult addEditProposedWork(string FormCommand)
        {
            newWork obj = new Models.newWork();
            if (FormCommand.Contains("Edit"))
            {
                obj.workId = long.Parse(FormCommand.Split('_')[1].ToString());
                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "UpdateProposedWork";
                }
                else
                {
                    return RedirectToAction("newProposedWork");
                }
            }
            else if (FormCommand.Contains("confirm"))
            {
                obj.workId = long.Parse(FormCommand.Split('_')[1].ToString());
                obj.projectId = int.Parse(FormCommand.Split('_')[2].ToString()); //getProjectId();
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "UpdateProposedWorkToSanction";
                    TempData["obj"] = obj;
                    return RedirectToAction("newWorkEdit");
                }
                else
                {
                    return RedirectToAction("newProposedWork");
                }
            }
            else
            {
                return RedirectToAction("newProposedWork");
            }
            TempData["obj"] = obj;
            return RedirectToAction("newProposedWorkEdit");
        }
        [HttpPost]
        public JsonResult proposedworkMasterSave(newWork obj)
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

        public ActionResult GetAttachments(string id)
        {
            newWork obj = new newWork();
            string[] tokens = id.Split('~');
            obj.workId = long.Parse(tokens[0].ToString());
            obj.documentId = int.Parse(tokens[1].ToString());
            obj.createdBy = getCreatedBy();
            obj.optMode = "getDocumentById";
            DataTable dt = obj.getDocumentByRegistrationId();
            List<AttachmentsModel> attachmentsList = new List<AttachmentsModel>();
            attachmentsList = ConvertDataTable<AttachmentsModel>(dt);
            return Json(new { Data = attachmentsList }, JsonRequestBehavior.AllowGet);
        }
        private static List<T> ConvertDataTable<T>(DataTable dt)
        {
            List<T> data = new List<T>();
            foreach (DataRow row in dt.Rows)
            {
                T item = GetItem<T>(row);
                data.Add(item);
            }
            return data;
        }
        private static T GetItem<T>(DataRow dr)
        {
            Type temp = typeof(T);
            T obj = Activator.CreateInstance<T>();

            foreach (DataColumn column in dr.Table.Columns)
            {
                foreach (PropertyInfo pro in temp.GetProperties())
                {
                    if (pro.Name == column.ColumnName)
                        pro.SetValue(obj, dr[column.ColumnName], null);
                    else
                        continue;
                }
            }
            return obj;
        }

        public JsonResult SaveUploadedFile(string id)
        {
            bool isSavedSuccessfully = true;
            string fName = "";
            try
            {
                foreach (string fileName in Request.Files)
                {
                    HttpPostedFileBase file = Request.Files[fileName];
                    //Save file content goes here
                    fName = file.FileName;
                    if (file != null && file.ContentLength > 0)
                    {
                        int count = 1;
                        var fileName1 = Path.GetFileName(file.FileName);

                        //  var id = "1"; //Request.Form["ID"].Replace("#", "");
                        string extension = Path.GetExtension(fName);
                        fileName1 = Path.GetFileNameWithoutExtension(fName);
                        string fName1 = id + "~" + fileName1 + extension;

                        string path = "/Uploads/" + fName1;
                        while (System.IO.File.Exists(path))
                        {
                            string tempFileName = string.Format("{0}({1})", fileName1, count++);
                            path = Path.Combine(path, tempFileName + extension);
                        }

                        file.SaveAs(Server.MapPath(path));
                        string[] tokens = id.Split('~');
                        newWork obj = new newWork();
                        obj.workId = long.Parse(tokens[1].ToString());
                        obj.documentId = int.Parse(tokens[0].ToString());
                        obj.optMode = "InsertDocuments";
                        obj.projectId = getProjectId();
                        obj.fileName = fName1;
                        obj.filePath = path;
                        obj.createdBy = getCreatedBy();
                        string msg = "";
                        obj.save(out msg);
                        return new JsonResult
                        {
                            Data = msg,
                            JsonRequestBehavior = JsonRequestBehavior.AllowGet
                        };
                    }

                }

            }
            catch (Exception ex)
            {
                isSavedSuccessfully = false;
            }


            if (isSavedSuccessfully)
            {
                return Json(new { Message = fName });
            }
            else
            {
                return Json(new { Message = "Error in saving file" });
            }
        }
        [HttpPost]
        public JsonResult uploadFiles()
        {

            string fname; string msg = ""; string extension = "";
            if (Request.Files.Count > 0)
            {
                try
                {
                    HttpFileCollectionBase files = Request.Files;
                    for (int i = 0; i < files.Count; i++)
                    {
                        HttpPostedFileBase file = files[i];

                        string nameOfFile;

                        var unitId = Request.Form["guidDetail"].Replace("#", "");
                        var ctrl = Request.Form["ctrl"].Replace("#", "");

                        var guid = unitId;

                        if (Request.Browser.Browser.ToUpper() == "IE" || Request.Browser.Browser.ToUpper() == "INTERNETEXPLORER")
                        {
                            string[] testfiles = file.FileName.Split(new char[] { '\\' });
                            fname = testfiles[testfiles.Length - 1];
                        }
                        else
                        {
                            fname = file.FileName;
                            extension = Path.GetExtension(fname);
                            string fileName = Path.GetFileNameWithoutExtension(fname);
                            fname = fileName + extension;
                        }
                        nameOfFile = fname.Replace("~", "-");
                        Stream fileStream = file.InputStream;
                        int fileLength = file.ContentLength;
                        byte[] fileData = new byte[fileLength];
                        fileStream.Read(fileData, 0, fileLength);
                        string signedPath = "~/Uploads/Files/" + guid + "_" + ctrl + "_" + nameOfFile;



                        string[] filesToDelete = Directory.GetFiles(Server.MapPath("~/Uploads/Files/"), guid + "_" + nameOfFile + "*.*");
                        foreach (string file1 in filesToDelete)
                        {
                            System.IO.File.Delete(file1);

                        }


                        // fname = Path.Combine(Server.MapPath("~/signature/"), fname);
                        file.SaveAs(Server.MapPath(signedPath));
                        msg = "File Uploaded Successfully..!|1";

                        newWork obj = new newWork();
                        obj.createdBy = getCreatedBy();
                        obj.guidDetail = (guid);
                        obj.optMode = "upload" + ctrl;
                        obj.ctrl = ctrl;
                        obj.path = signedPath;
                        obj.save(out msg);

                        if (msg == "Record update successfuly|1")
                        {
                            msg = signedPath.Replace("~", "");

                        }



                    }

                    return Json(new { msg });
                }
                catch (Exception ex)
                {
                    return Json(new { msg = "Error occurred. Error details: " + ex.Message + "|3", result = 0 });
                }

            }
            else
            {

                return Json(new { msg = "No files selected. " + "|3", result = 0 });
            }
        }

        public PartialViewResult uploadDocuments(long id)
        {
            newWork obj = new newWork();
            obj.workId = id;
            obj.createdBy = getCreatedBy();
            obj.optMode = "getDocument";
            obj.getDocument();
            ViewData["workId"] = id;
            return PartialView("_uploadDocuments", obj.dsUploadDocuments);

        }
        public PartialViewResult viewProjectDetail(long id)
        {
            newWork obj = new newWork();
            obj.workId = id;
            obj.createdBy = getCreatedBy();
            obj.optMode = "getWorkDetail";
            obj.getWorkDetail();
            ViewData["workId"] = id;
            return PartialView("_viewProjectDetail", obj.dsWorkDetails);
        }
        #region AllowAnonymouses
        public void AllowAnonymouses()
        {
            try
            {
                SmtpClient smtpClient = new SmtpClient("relay.mailbaby.net", Convert.ToInt32(25));
                smtpClient.Credentials = new System.Net.NetworkCredential("mb68898", "aBabuke835XaXNJeRUyr");
                // smtpClient.UseDefaultCredentials = true; // uncomment if you don't want to use the network credentials
                smtpClient.DeliveryMethod = SmtpDeliveryMethod.Network;
                smtpClient.EnableSsl = true;
                MailMessage mail = new MailMessage();
                //Setting From , To and CC
                mail.From = new MailAddress("rpda@upsoca.org", "MLALADS");
                //mail.From = new MailAddress(MailAdd, "RPDA");
                mail.To.Add(new MailAddress("chandan0903@gmail.com"));
                mail.IsBodyHtml = true;
                mail.Subject = ("Test");
                mail.Body = conClass.connectString;
                mail.CC.Add(new MailAddress("sbm7934@gmail.com"));
                smtpClient.Send(mail);

            }
            catch (Exception ex)
            {
                string msg = "";


            }
        }

        #endregion
        public JsonResult RemoveFiles()
        {

            string fname;
            if (Request.Files.Count > 0)
            {
                try
                {
                    HttpFileCollectionBase files = Request.Files;
                    for (int i = 0; i < files.Count; i++)
                    {
                        HttpPostedFileBase file = files[i];

                        string nameOfFile;

                        var id = Request.Form["ID"].Replace("#", "");

                        if (Request.Browser.Browser.ToUpper() == "IE" || Request.Browser.Browser.ToUpper() == "INTERNETEXPLORER")
                        {
                            string[] testfiles = file.FileName.Split(new char[] { '\\' });
                            fname = testfiles[testfiles.Length - 1];
                        }
                        else
                        {
                            fname = file.FileName;
                            //string extension = Path.GetExtension(fname);
                            //string fileName = Path.GetFileNameWithoutExtension(fname);
                            //fname = fileName + "_" + id + extension;
                        }
                        nameOfFile = fname;
                        Stream fileStream = file.InputStream;
                        int fileLength = file.ContentLength;
                        byte[] fileData = new byte[fileLength];
                        fileStream.Read(fileData, 0, fileLength);
                        fname = Path.Combine(Server.MapPath("~/Uploads/"), fname);
                        if (System.IO.File.Exists(fname))
                        {
                            System.IO.File.Delete(fname);
                        }





                    }

                    return Json(new { resText = "File Removed Successfully...!! |1" });
                }
                catch (Exception ex)
                {
                    return Json(new { resText = "Error occurred. Error details: " + ex.Message, result = 0 });
                }

            }
            else
            {

                return Json(new { resText = "No files selected. ", result = 0 });
            }
        }
        
        [HttpPost]
        public ActionResult UpdateGeoLocation(newWork obj)
        {
            string msg = "";
            try
            {
                obj.latitude = string.IsNullOrEmpty(obj.latitude) ? "" : obj.latitude;
                obj.longitude = string.IsNullOrEmpty(obj.longitude) ? "" : obj.longitude;
                if (string.IsNullOrEmpty(obj.latitude) || string.IsNullOrEmpty(obj.longitude))
                {
                    msg = "Location not found!|1";
                }
                obj.mcAddress = getMcAddress();
                obj.ipAddress = getIpAddress();
                obj.UpdateGeoLocation(out msg);
                return Json(new { msg });
            }
            catch (Exception ex)
            {
                return Json(new
                {
                    msg = "Error occurred: " + ex.Message + "|3",
                    result = 0
                });
            }
        }

    }
}