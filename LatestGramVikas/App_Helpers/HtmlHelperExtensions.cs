#region Using

using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Linq;
using System.Web.Mvc;
using GramVikas.Models;

#endregion

namespace GramVikas
{
    public class MyCurentUser
    {     
        public List<string> _userHasPermission;
        public List<string> _userHasNotifications;
        private string _userName;        
        private string _parentId;
        private string _referralId;               
        private string _FirstName;       
        private string _userCode;
        private string _billingDate;
        private decimal _availableBZP;
        private decimal _heldBZP;
        private string _bzpWalletAddress;

        private decimal _referalReward;
        private decimal _buyReward;
        private decimal _levelReward;

        private decimal _liveRate1;
        private decimal _liveRate2;

        private int _companyId;
        private string _outletName;
        private bool _isCompanyUser;

        public List<string> userHasPermission
        {
            get
            {
                
                var currentuser = System.Threading.Thread.CurrentPrincipal;
                var context = new UsersContext();
                var username = currentuser.Identity.Name;
                var user = context.UserProfiles.SingleOrDefault(u => u.UserName == username);

                List<string> S = new List<string>();
                projectDetail cm = new projectDetail();
                cm.createdBy = username;
                cm.optMode = "userPermission";
                DataSet ds = new DataSet();
                ds = cm.getDataSet();
                foreach (DataRow dr in ds.Tables[0].Rows)
                {
                    S.Add(dr[0].ToString());
                }
                _userHasPermission = S;
                return _userHasPermission;
            }

        }
        
        public List<string> userHasNotifications
        {
            get
            {

                var currentuser = System.Threading.Thread.CurrentPrincipal;
                var context = new UsersContext();
                var username = currentuser.Identity.Name;
                var user = context.UserProfiles.SingleOrDefault(u => u.UserName == username);

                List<string> S = new List<string>();
                projectDetail cm = new projectDetail();
                cm.createdBy = username;
                cm.optMode = "userNotifications";
                DataSet ds = new DataSet();
                ds = cm.getDataSet();
                foreach (DataRow dr in ds.Tables[0].Rows)
                {
                    S.Add(dr[0].ToString());
                }
                _userHasNotifications = S;
                return _userHasNotifications;
            }

        }


        public Boolean HasPermission(string permission)
        {
            bool retVal = false;

            if (this.userHasPermission.Contains(permission))
            {
                retVal = true;
            }
            return retVal;
        }

        public decimal LiveRateOne
        {
            get
            {
                var currentuser = System.Threading.Thread.CurrentPrincipal;
                projectDetail rd = new projectDetail();
                rd.createdBy = currentuser.Identity.Name;
                rd.optMode = "getLiveRate";                
                DataSet ds = new DataSet();
                ds = rd.getDataSet();
                if (ds != null)
                {
                    if (ds.Tables.Count > 0)
                    {
                        if (ds.Tables[0] != null)
                        {
                            if (ds.Tables[0].Rows.Count > 0)
                            {
                                _liveRate1 = Convert.ToDecimal(ds.Tables[0].Rows[0]["rateInINR"].ToString());
                            }
                            else
                            {
                                _liveRate1 = 0;
                            }
                        }
                        else
                        {
                            _liveRate1 = 0;
                        }
                    }
                    else
                    {
                        _liveRate1 = 0;
                    }
                }
                else
                {
                    _liveRate1 = 0;
                }
                return _liveRate1;
            }


            set
            {

            }
        }
        public decimal LiveRateTwo
        {
            get
            {
                decimal rate = Convert.ToDecimal(ConfigurationManager.AppSettings["liveRateChandra"].ToString());

                return _liveRate2 = rate;
            }


            set
            {

            }
        }


        public string UserName
        {            
            get {
                var currentuser = System.Threading.Thread.CurrentPrincipal;              
               
             return   _userName = currentuser.Identity.Name;
            }


            set {

            }
        }

        public string OutletName
        {
            get
            {
                var currentuser = System.Threading.Thread.CurrentPrincipal;
                projectDetail rd = new projectDetail();
                rd.createdBy = currentuser.Identity.Name;
                rd.optMode = "getProjectName";
                DataSet ds = new DataSet();
                ds = rd.getDataSet();
                if (ds != null)
                {
                    if (ds.Tables.Count > 0)
                    {
                        if (ds.Tables[0] != null)
                        {
                            if (ds.Tables[0].Rows.Count > 0)
                            {
                                _outletName = ds.Tables[0].Rows[0][0].ToString();
                            }
                            else
                            {
                                _outletName = "";
                            }
                        }
                        else
                        {
                            _outletName = "";
                        }
                    }
                    else
                    {
                        _outletName = "";
                    }
                }
                else
                {
                    _outletName = "";
                }
                return _outletName;
            }


            set
            {

            }
        }
        public string BillingDate
        {
            get
            {
                var currentuser = System.Threading.Thread.CurrentPrincipal;
                projectDetail rd = new projectDetail();
                rd.createdBy = currentuser.Identity.Name;
                rd.optMode = "getProjectName";
                DataSet ds = new DataSet();
                ds = rd.getDataSet();
                if(ds!=null)
                {
                    if(ds.Tables.Count>0)
                    {
                        if(ds.Tables[0]!=null)
                        {
                            if(ds.Tables[0].Rows.Count>0)
                            {
                                _billingDate = ds.Tables[0].Rows[0][1].ToString();
                            }
                            else
                            {
                                _billingDate =DateTime.UtcNow.AddMinutes(330).ToString("dd/MM/yyyy");
                            }
                        }
                        else
                        {
                            _billingDate = DateTime.UtcNow.AddMinutes(330).ToString("dd/MM/yyyy");
                        }
                    }
                    else
                    {
                        _billingDate = DateTime.UtcNow.AddMinutes(330).ToString("dd/MM/yyyy");
                    }
                }
                else
                {
                    _billingDate = DateTime.UtcNow.AddMinutes(330).ToString("dd/MM/yyyy");
                }
                return _billingDate;
            }


            set
            {

            }
        }

        public string FirstName
        {
            get
            {
                var currentuser = System.Threading.Thread.CurrentPrincipal;
                projectDetail rd = new projectDetail();
                rd.createdBy = currentuser.Identity.Name;
                rd.optMode = "getUserDetail";
                DataSet ds = new DataSet();
                ds = rd.getDataSet();
                if (ds != null)
                {
                    if (ds.Tables.Count > 0)
                    {
                        if (ds.Tables[0] != null)
                        {
                            if (ds.Tables[0].Rows.Count > 0)
                            {
                                _FirstName = ds.Tables[0].Rows[0]["FirstName"].ToString();
                            }
                            else
                            {
                                _FirstName = "";
                            }
                        }
                        else
                        {
                            _FirstName = "";
                        }
                    }
                    else
                    {
                        _FirstName = "";
                    }
                }
                else
                {
                    _FirstName = "";
                }
                return _FirstName;
            }


            set
            {

            }
        }

        public string ParentId
        {
            get
            {
                var currentuser = System.Threading.Thread.CurrentPrincipal;
                projectDetail rd = new projectDetail();
                rd.createdBy = currentuser.Identity.Name;
                rd.optMode = "getUserDetail";
                DataSet ds = new DataSet();
                ds = rd.getDataSet();
                if (ds != null)
                {
                    if (ds.Tables.Count > 0)
                    {
                        if (ds.Tables[0] != null)
                        {
                            if (ds.Tables[0].Rows.Count > 0)
                            {
                                _parentId = ds.Tables[0].Rows[0]["parentId"].ToString();
                            }
                            else
                            {
                                _parentId = "";
                            }
                        }
                        else
                        {
                            _parentId = "";
                        }
                    }
                    else
                    {
                        _parentId = "";
                    }
                }
                else
                {
                    _parentId = "";
                }
                return _parentId;
            }


            set
            {

            }
        }
        public string ReferralId
        {
            get
            {
                var currentuser = System.Threading.Thread.CurrentPrincipal;
                projectDetail rd = new projectDetail();
                rd.createdBy = currentuser.Identity.Name;
                rd.optMode = "getUserDetail";
                DataSet ds = new DataSet();
                ds = rd.getDataSet();
                if (ds != null)
                {
                    if (ds.Tables.Count > 0)
                    {
                        if (ds.Tables[0] != null)
                        {
                            if (ds.Tables[0].Rows.Count > 0)
                            {
                                _referralId = ds.Tables[0].Rows[0]["referralId"].ToString();
                            }
                            else
                            {
                                _referralId = "";
                            }
                        }
                        else
                        {
                            _referralId = "";
                        }
                    }
                    else
                    {
                        _referralId = "";
                    }
                }
                else
                {
                    _referralId = "";
                }
                return _referralId;
            }


            set
            {

            }
        }

        public string UserCode
        {
            get
            {
                var currentuser = System.Threading.Thread.CurrentPrincipal;
                projectDetail rd = new projectDetail();
                rd.createdBy = currentuser.Identity.Name;
                rd.optMode = "getUserDetail";
                DataSet ds = new DataSet();
                ds = rd.getDataSet();
                if (ds != null)
                {
                    if (ds.Tables.Count > 0)
                    {
                        if (ds.Tables[0] != null)
                        {
                            if (ds.Tables[0].Rows.Count > 0)
                            {
                                _userCode = ds.Tables[0].Rows[0]["userCode"].ToString();
                            }
                            else
                            {
                                _userCode = "";
                            }
                        }
                        else
                        {
                            _userCode = "";
                        }
                    }
                    else
                    {
                        _userCode = "";
                    }
                }
                else
                {
                    _userCode = "";
                }
                return _userCode;
            }


            set
            {

            }
        }

        public decimal AvailableBZP
        {
            get
            {
                var currentuser = System.Threading.Thread.CurrentPrincipal;
                projectDetail rd = new projectDetail();
                rd.createdBy = currentuser.Identity.Name;
                rd.optMode = "getUserDetail";
                DataSet ds = new DataSet();
                ds = rd.getDataSet();
                if (ds != null)
                {
                    if (ds.Tables.Count > 0)
                    {
                        if (ds.Tables[0] != null)
                        {
                            if (ds.Tables[0].Rows.Count > 0)
                            {
                                _availableBZP = Convert.ToDecimal(ds.Tables[0].Rows[0]["availableBZP"].ToString());
                            }
                            else
                            {
                                _availableBZP = 0;
                            }
                        }
                        else
                        {
                            _availableBZP = 0;
                        }
                    }
                    else
                    {
                        _availableBZP = 0;
                    }
                }
                else
                {
                    _availableBZP = 0;
                }
                return _availableBZP ;
            }


            set
            {

            }
        }

        public decimal HeldBZP
        {
            get
            {
                var currentuser = System.Threading.Thread.CurrentPrincipal;
                projectDetail rd = new projectDetail();
                rd.createdBy = currentuser.Identity.Name;
                rd.optMode = "getUserDetail";
                DataSet ds = new DataSet();
                ds = rd.getDataSet();
                if (ds != null)
                {
                    if (ds.Tables.Count > 0)
                    {
                        if (ds.Tables[0] != null)
                        {
                            if (ds.Tables[0].Rows.Count > 0)
                            {
                                _heldBZP = Convert.ToDecimal(ds.Tables[0].Rows[0]["HeldBZP"].ToString());
                            }
                            else
                            {
                                _heldBZP = 0;
                            }
                        }
                        else
                        {
                            _heldBZP = 0;
                        }
                    }
                    else
                    {
                        _heldBZP = 0;
                    }
                }
                else
                {
                    _heldBZP = 0;
                }
                return _heldBZP;
            }


            set
            {

            }
        }
        public string BzpWalletAddress
        {
            get
            {
                var currentuser = System.Threading.Thread.CurrentPrincipal;
                projectDetail rd = new projectDetail();
                rd.createdBy = currentuser.Identity.Name;
                rd.optMode = "getUserDetail";
                DataSet ds = new DataSet();
                ds = rd.getDataSet();
                if (ds != null)
                {
                    if (ds.Tables.Count > 0)
                    {
                        if (ds.Tables[0] != null)
                        {
                            if (ds.Tables[0].Rows.Count > 0)
                            {
                                _bzpWalletAddress = ds.Tables[0].Rows[0]["bzpWalletAddress"].ToString();
                            }
                            else
                            {
                                _bzpWalletAddress = "";
                            }
                        }
                        else
                        {
                            _bzpWalletAddress = "";
                        }
                    }
                    else
                    {
                        _bzpWalletAddress = "";
                    }
                }
                else
                {
                    _bzpWalletAddress = "";
                }
                return _bzpWalletAddress;
            }


            set
            {

            }
        }

        public decimal BuyReward
        {
            get
            {
                var currentuser = System.Threading.Thread.CurrentPrincipal;
                projectDetail rd = new projectDetail();
                rd.createdBy = currentuser.Identity.Name;
                rd.optMode = "getRewardDetail";
                DataSet ds = new DataSet();
                ds = rd.getDataSet();
                if (ds != null)
                {
                    if (ds.Tables.Count > 0)
                    {
                        if (ds.Tables[0] != null)
                        {
                            if (ds.Tables[0].Rows.Count > 0)
                            {
                                _buyReward = Convert.ToDecimal(ds.Tables[0].Rows[0]["buyReward"].ToString());
                            }
                            else
                            {
                                _buyReward = 0;
                            }
                        }
                        else
                        {
                            _buyReward = 0;
                        }
                    }
                    else
                    {
                        _buyReward = 0;
                    }
                }
                else
                {
                    _buyReward = 0;
                }
                return _buyReward;
            }


            set
            {

            }
        }

        public decimal ReferralReward
        {
            get
            {
                var currentuser = System.Threading.Thread.CurrentPrincipal;
                projectDetail rd = new projectDetail();
                rd.createdBy = currentuser.Identity.Name;
                rd.optMode = "getRewardDetail";
                DataSet ds = new DataSet();
                ds = rd.getDataSet();
                if (ds != null)
                {
                    if (ds.Tables.Count > 0)
                    {
                        if (ds.Tables[0] != null)
                        {
                            if (ds.Tables[0].Rows.Count > 0)
                            {
                                _referalReward = Convert.ToDecimal(ds.Tables[0].Rows[0]["referralReward"].ToString());
                            }
                            else
                            {
                                _referalReward = 0;
                            }
                        }
                        else
                        {
                            _referalReward = 0;
                        }
                    }
                    else
                    {
                        _referalReward = 0;
                    }
                }
                else
                {
                    _referalReward = 0;
                }
                return _referalReward;
            }


            set
            {

            }
        }

        public decimal LevelReward
        {
            get
            {
                var currentuser = System.Threading.Thread.CurrentPrincipal;
                projectDetail rd = new projectDetail();
                rd.createdBy = currentuser.Identity.Name;
                rd.optMode = "getRewardDetail";
                DataSet ds = new DataSet();
                ds = rd.getDataSet();
                if (ds != null)
                {
                    if (ds.Tables.Count > 0)
                    {
                        if (ds.Tables[0] != null)
                        {
                            if (ds.Tables[0].Rows.Count > 0)
                            {
                                _levelReward = Convert.ToDecimal(ds.Tables[0].Rows[0]["LevelReward"].ToString());
                            }
                            else
                            {
                                _levelReward = 0;
                            }
                        }
                        else
                        {
                            _levelReward = 0;
                        }
                    }
                    else
                    {
                        _levelReward = 0;
                    }
                }
                else
                {
                    _levelReward = 0;
                }
                return _levelReward;
            }


            set
            {

            }
        }

        public int companyId
        {
            get
            {
                var context = new UsersContext();
                var currentuser = System.Threading.Thread.CurrentPrincipal;
                var username = currentuser.Identity.Name;
                var user = context.UserProfiles.SingleOrDefault(u => u.UserName == username);


                return _companyId = user.companyId;
            }


            set
            {

            }
        }
        public bool isCompanyUser
        {
            get
            {
                var context = new UsersContext();
                var currentuser = System.Threading.Thread.CurrentPrincipal;
                var username = currentuser.Identity.Name;
                var user = context.UserProfiles.SingleOrDefault(u => u.UserName == username);
                return _isCompanyUser = user.isCompanyUser;
            }


            set
            {

            }
        }

    }

    public class HandleAntiforgeryTokenErrorAttribute : HandleErrorAttribute
    {
        public override void OnException(ExceptionContext filterContext)
        {
            filterContext.ExceptionHandled = true;
            filterContext.Result = new RedirectToRouteResult(new System.Web.Routing.RouteValueDictionary(new { action = "Login", controller = "Account" }));
        }
    }


}