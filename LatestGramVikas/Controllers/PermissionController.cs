using System;
using System.Collections.Generic;
using System.Data;
using System.IO;
using System.Reflection;
using System.Web;
using System.Web.Mvc;
using GramVikas.Models;


namespace GramVikas.Controllers
{
    [Authorize]

    public class PermissionController : BaseController
    {
        // GET: Masters
        public static string Base64Encode(string text)
        {
            return System.Convert.ToBase64String(System.Text.Encoding.UTF8.GetBytes(text));
        }
        

        #region Roles
        public ActionResult roleMaster()
        {
            TempData["menuId"] = " roleMaster";
            return View();
        }

        public ActionResult roleMasterEdit()
        {
            roleMaster obj = new roleMaster();
            if (TempData["obj"] != null)
            {
                obj = (roleMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getRole(roleMaster obj)
        {

            obj.optMode = "select";            
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public ActionResult addEditRole(string FormCommand)
        {
            roleMaster obj = new Models.roleMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.roleId = int.Parse(FormCommand.Split('_')[1].ToString());              
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("roleMaster");
                }
            }
            else
            {
                return RedirectToAction("roleMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("roleMasterEdit");
        }

        [HttpPost]
        public JsonResult roleMasterSave(roleMaster obj)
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
               
        #region Permission
        public ActionResult permissionMaster()
        {
            TempData["menuId"] = "permissionMaster";
            return View();
        }

        public ActionResult permissionMasterEdit()
        {
            permissionMaster obj = new permissionMaster();
            if (TempData["obj"] != null)
            {
                obj = (permissionMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getPermission(permissionMaster obj)
        {

            obj.optMode = "select";
           
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public ActionResult addEditPermission(string FormCommand)
        {
            permissionMaster obj = new Models.permissionMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.id = int.Parse(FormCommand.Split('_')[1].ToString());                
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("permissionMaster");
                }
            }
            else
            {
                return RedirectToAction("permissionMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("permissionMasterEdit");
        }

        [HttpPost]
        public JsonResult permissionMasterSave(permissionMaster obj)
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

        #region RolePermission
        public ActionResult rolePermissionMaster()
        {
            TempData["menuId"] = "rolePermissionMaster";
            return View();
        }

        public ActionResult rolePermissionMasterEdit()
        {
            rolePermissionMaster obj = new rolePermissionMaster();
            if (TempData["obj"] != null)
            {
                obj = (rolePermissionMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getRolePermission(rolePermissionMaster obj)
        {

            obj.optMode = "select";

            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public ActionResult addEditRolePermission(string FormCommand)
        {
            rolePermissionMaster obj = new Models.rolePermissionMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.roleId = int.Parse(FormCommand.Split('_')[1].ToString());
                obj.permissionId = int.Parse(FormCommand.Split('_')[1].ToString());
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("rolePermissionMaster");
                }
            }
            else
            {
                return RedirectToAction("rolePermissionMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("rolePermissionMasterEdit");
        }

        [HttpPost]
        public JsonResult rolePermissionMasterSave(rolePermissionMaster obj)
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

        #region Users
        public ActionResult userMaster()
         {
            TempData["menuId"] = " userMaster";
            return View();
        }

        public ActionResult userMasterEdit()
        {
            userMaster obj = new userMaster();
            if (TempData["obj"] != null)
            {
                obj = (userMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }
        public string getUser(userMaster obj)
        {

            obj.optMode = "select";
            if(obj.OutletId<=0)
            {
                obj.OutletId = getProjectId();
            }
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public ActionResult addEditUser(string FormCommand)
        {
            userMaster obj = new Models.userMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.UserId = int.Parse(FormCommand.Split('_')[1].ToString());
                obj.OutletId = int.Parse(FormCommand.Split('_')[2].ToString());
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("userMaster");
                }
            }
            else
            {
                return RedirectToAction("userMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("userMasterEdit");
        }

        [HttpPost]
        public JsonResult userMasterSave(userMaster obj)
        {
            string msg = "";
            if (obj.OutletId <= 0)
            {
                obj.OutletId = getProjectId();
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

        #region department CRUD
        public ActionResult departmentMaster()
        {
            return View();
        }
        public ActionResult departmentMasterEdit()
        {
            departmentMaster obj = new departmentMaster();
            if (TempData["obj"] != null)
            {
                obj = (departmentMaster)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }

        public string getRestaurent()
        {
            departmentMaster obj = new departmentMaster();
            obj.optMode = "select";
            obj.departmentId = getCompanyId();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public ActionResult addEditRestaurent(string FormCommand)
        {
            departmentMaster obj = new Models.departmentMaster();
            if (FormCommand.Contains("Edit"))
            {
                obj.departmentId = int.Parse(FormCommand.Split('_')[1].ToString());
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("departmentMaster");
                }
            }
            else if (FormCommand.Contains("AddRestUser"))
            {
                RegisterModel m = new RegisterModel();
                m.companyId = int.Parse(FormCommand.Split('_')[1].ToString());
                m.isCompanyUser = true;

                TempData["user"] = m;
                return RedirectToAction("register", "Account");

            }
            else
            {
                return RedirectToAction("departmentMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("departmentMasterEdit");
        }

        [HttpPost]
        public JsonResult restaurentMasterSave(departmentMaster obj)
        {
            string msg = "";
            string restaurantId = "";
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

        #region SubDepartmentDetail
        public ActionResult subDepartmentMaster()
        {
            return View();
        }

      
        public ActionResult subDepartmentMasterEdit()
        {
            projectDetail obj = new projectDetail();
            if (TempData["obj"] != null)
            {
                obj = (projectDetail)TempData["obj"];
            }
            else
            {
                obj.optMode = "Insert";
            }

            return View(obj);
        }

        public string getRestaurentDetail()
        {
            projectDetail obj = new projectDetail();
            obj.optMode = "select";
            obj.companyId = getCompanyId();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }

        [HttpPost]
        public JsonResult selectPackageAmount(ddlBinder obj)
        {
            string msg = "";

            obj.ipAddress = getIpAddress();
            obj.mcAddress = getMcAddress();
            obj.createdBy = getCreatedBy();
            DataSet ds = obj.getDataSet();
            return new JsonResult
            {
                Data = ds.Tables[0].Rows[0][0].ToString(),
                JsonRequestBehavior = JsonRequestBehavior.AllowGet
            };

        }

        [HttpPost]
        public ActionResult addEditRestaurentDetail(string FormCommand)
        {
            projectDetail obj = new Models.projectDetail();
            if (FormCommand.Contains("Edit"))
            {
                obj.companyId = getCompanyId();
                obj.projectId = int.Parse(FormCommand.Split('_')[1].ToString());
                obj.optMode = "selectById";
                if (obj.getObject())
                {
                    obj.optMode = "Update";

                }
                else
                {
                    return RedirectToAction("subDepartmentMaster");
                }
            }
            else if (FormCommand.Contains("AddOutletUser"))
            {
                RegisterModel m = new RegisterModel();
                string[] r = FormCommand.Split('_');
                m.companyId = int.Parse(r[1].ToString());
                m.projectId = int.Parse(r[2].ToString());
                m.CreatedUsers = int.Parse(r[3].ToString());
                m.AllowedUsers = int.Parse(r[4].ToString());
                m.isCompanyUser = false;

                TempData["user"] = m;
                return RedirectToAction("register", "Account");

            }
            else
            {
                return RedirectToAction("subDepartmentMaster");
            }
            TempData["obj"] = obj;
            return RedirectToAction("subDepartmentMasterEdit");
        }

      
        [HttpPost]
        public JsonResult restaurentDetailSave(projectDetail obj)
        {
            string msg = "";
            obj.companyId = getCompanyId();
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

        #region Register User
        [HttpPost]
        public string getOutletUser(projectDetail obj)
        {

            obj.optMode = "selectOutletUsers";
            //  obj.outletId = getOutletId();
            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }
        [HttpPost]
        public string getRestaurentUser(projectDetail obj)
        {

            obj.optMode = "selectRestaurentUsers";

            var JSONString = jsonConverter.jsonConverter.getJSonString(obj.getDataSet());
            return JSONString;
        }
        [HttpPost]
        public JsonResult deleteUser(projectDetail obj)
        {
            string msg = "";
            obj.optMode = "DeleteUser";
            obj.projectId = getProjectId();
            obj.save(out msg);

            return new JsonResult
            {
                Data = msg,
                JsonRequestBehavior = JsonRequestBehavior.AllowGet
            };
        }
        #endregion

    }
}