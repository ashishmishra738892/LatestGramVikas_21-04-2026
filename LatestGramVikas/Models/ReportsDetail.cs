using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{

    public class ReportsDetail : commonClass
    {

        public string bookingType { get; set; }
        public string schemeType { get; set; }
        public int projectId { get; set; }
        public int workId { get; set; }
        public int yearId { get; set; }
        public int iaId { get; set; }
        public string applicationType { get; set; }
        public int zoneId { get; set; }
        public int districtId { get; set; }
        public int seatId { get; set; }
        public int electionYearId { get; set; }
        public int seatTypeId { get; set; }
        public int divisionId { get; set; }
        public int minDays { get; set; }
        public int maxDays { get; set; }
        public string type { get; set; }
        public string vidyakName { get; set; }
        public DateTime fromDate { get; set; }
        public DateTime toDate { get; set; }       
        public DataTable dtEmployeeType { get; set; }      
        public DataTable dtTotalDue { get; set; }
        public DataTable dtWorkDetails { get; set; }
     

        public string trxnType { get; set; }


        public DataSet getDataSet()
        {
            string connectionString = conClass.connectString;
            SqlDataAdapter da = new SqlDataAdapter();
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                if (this.optMode == "expenseSummaryDetailsDistrictWise")
                {
                    da = new SqlDataAdapter("ReportSP_expenseSummaryDetailsDistrictWise", con);
                    da.SelectCommand.CommandTimeout = 0;
                }
                else if (this.optMode == "getProposedWorkDetails")
                {
                    da = new SqlDataAdapter("ReportSP_getProposedWorkDetails", con);
                    da.SelectCommand.CommandTimeout = 0;
                }
                else if (this.optMode == "workAssignedIA")
                {
                    da = new SqlDataAdapter("ReportSP_workAssignedIA", con);
                    da.SelectCommand.CommandTimeout = 0;
                }
                else if (this.optMode == "getDPRDetails")
                {
                    da = new SqlDataAdapter("ReportSP_getDPRDetails", con);
                    da.SelectCommand.CommandTimeout = 0;
                }
                else if (this.optMode == "selectGoDetails")
                {
                    da = new SqlDataAdapter("ReportSP_selectGoDetails", con);
                    da.SelectCommand.CommandTimeout = 0;
                }
                else if (this.optMode == "districtWiseApplication")
                {
                    da = new SqlDataAdapter("ReportSP_districtWiseApplication", con);
                    da.SelectCommand.CommandTimeout = 0;
                }
                else if (this.optMode == "getWorkDetails")
                {
                    da = new SqlDataAdapter("ReportSP_getWorkDetails", con);
                    da.SelectCommand.CommandTimeout = 0;
                }
                else if (this.optMode == "MLAWiseApplication" || this.optMode == "getWorkMLAPhysicalWise" || this.optMode== "getWorkMLAWisePhysical")
                {
                    da = new SqlDataAdapter("ReportSP_MLAWiseApplication", con);
                    da.SelectCommand.CommandTimeout = 0;
                }
                else if (this.optMode == "expenseSummaryDetailsIAWise" || this.optMode == "iaWiseReport")
                {
                    da = new SqlDataAdapter("ReportSP_iaWise", con);
                    da.SelectCommand.CommandTimeout = 0;
                }
                else if (this.optMode == "getDashboardGraph" || this.optMode == "DashboardFigures")
                {
                    da = new SqlDataAdapter("ReportSP_getDashboardGraph", con);
                    da.SelectCommand.CommandTimeout = 0;
                }
                else if (this.optMode == "MLAWiseFundRelease" || this.optMode == "DistrictWiseFundReleaseConsolidated" || this.optMode == "DistrictWiseFundRelease")
                {
                    da = new SqlDataAdapter("ReportSP_FundRelease", con);
                    da.SelectCommand.CommandTimeout = 0;
                }
                else if (this.optMode == "mlaProfile" || this.optMode == "districtProfile")
                {
                    da = new SqlDataAdapter("ReportSP_Profile", con);
                    da.SelectCommand.CommandTimeout = 0;
                }
                else if (this.optMode == "koshagarLog" || this.optMode == "transactionLog")
                {
                    da = new SqlDataAdapter("ReportSP_Log", con);
                    da.SelectCommand.CommandTimeout = 0;
                }
                else if (this.optMode == "WorkPaymentDetails" || this.optMode == "selectWorkForFirstInstallmentStatus")
                {
                    da = new SqlDataAdapter("ReportSP_WorkPaymentDetails", con);
                    da.SelectCommand.CommandTimeout = 0;
                }
                else if (this.optMode == "mlaProfile" || this.optMode == "districtProfile" || this.optMode== "userProfile")
                {
                    da = new SqlDataAdapter("ReportSP_Profile", con);
                    da.SelectCommand.CommandTimeout = 0;
                }

                else if (this.optMode == "dtodTransfer")
                {
                    da = new SqlDataAdapter("dtodTransfer", con);
                    da.SelectCommand.CommandTimeout = 0;
                }

                else
                {
                     da = new SqlDataAdapter("ReportSP_Select", con);
                    da.SelectCommand.CommandTimeout = 0;
                }
                
                

                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@projectId", this.projectId);
                da.SelectCommand.Parameters.AddWithValue("@divisionId", this.divisionId);
                da.SelectCommand.Parameters.AddWithValue("@districtId", this.districtId);
                da.SelectCommand.Parameters.AddWithValue("@iaId", this.iaId);
                da.SelectCommand.Parameters.AddWithValue("@workId", this.workId);
                
                da.SelectCommand.Parameters.AddWithValue("@seatId", this.seatId);
                da.SelectCommand.Parameters.AddWithValue("@seatTypeId", this.seatTypeId);
                da.SelectCommand.Parameters.AddWithValue("@electionYearId", this.electionYearId);

                da.SelectCommand.Parameters.AddWithValue("@minDays", this.minDays);
                da.SelectCommand.Parameters.AddWithValue("@maxDays", this.maxDays);
                da.SelectCommand.Parameters.AddWithValue("@type", this.type);

                da.SelectCommand.Parameters.AddWithValue("@zoneid", this.zoneId);
                da.SelectCommand.Parameters.AddWithValue("@yearId", this.yearId);                
                da.SelectCommand.Parameters.AddWithValue("@applicationType", this.applicationType);
                da.SelectCommand.Parameters.AddWithValue("@schemeType", this.schemeType);
                if (this.fromDate != DateTime.MinValue)
                {
                    da.SelectCommand.Parameters.Add("@fromDate", SqlDbType.Date)
                                               .Value = this.fromDate.Date;
                }

                if (this.toDate != DateTime.MinValue)
                {
                    da.SelectCommand.Parameters.Add("@toDate", SqlDbType.Date)
                                               .Value = this.toDate.Date;
                }

                da.SelectCommand.Parameters.AddWithValue("@USERNAME", this.createdBy);
                da.SelectCommand.Parameters.AddWithValue("@optMode", this.optMode);
                DataSet ds = new DataSet();

                da.Fill(ds);
                return ds;
            }
        }
        public DataSet getWorkNotification()
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("sp_GetWorkNotification", con);
                if (this.optMode == "allEmployeeReport")
                {
                    da.SelectCommand.CommandTimeout = 0;
                }

                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@zoneId", this.zoneId);
                da.SelectCommand.Parameters.AddWithValue("@projectId", this.projectId);
                da.SelectCommand.Parameters.AddWithValue("@workId", this.workId);
                da.SelectCommand.Parameters.AddWithValue("@districtId", this.districtId);
                da.SelectCommand.Parameters.AddWithValue("@divisionId", this.divisionId);
                da.SelectCommand.Parameters.AddWithValue("@username", this.createdBy);
                da.SelectCommand.Parameters.AddWithValue("@optMode", this.optMode);
                DataSet ds = new DataSet();

                da.Fill(ds);
                return ds;
            }
        }

        public DataSet getWorkProcessDataSet()
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("sp_WorkProcessReport", con);
                if (this.optMode == "allEmployeeReport")
                {
                    da.SelectCommand.CommandTimeout = 0;
                }

                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@zoneId", this.zoneId);
                da.SelectCommand.Parameters.AddWithValue("@projectId", this.projectId);
                da.SelectCommand.Parameters.AddWithValue("@districtId", this.districtId);
                da.SelectCommand.Parameters.AddWithValue("@divisionId", this.divisionId);
                da.SelectCommand.Parameters.AddWithValue("@yearId", this.yearId);
                da.SelectCommand.Parameters.AddWithValue("@username", this.createdBy);
                da.SelectCommand.Parameters.AddWithValue("@optMode", this.optMode);
                DataSet ds = new DataSet();

                da.Fill(ds);
                return ds;
            }
        }
        public DataSet getDrillReport()
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("sp_getDrillReport", con);
                if (this.optMode == "allEmployeeReport")
                {
                    da.SelectCommand.CommandTimeout = 0;
                }

                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@yearId", this.yearId);
                DataSet ds = new DataSet();

                da.Fill(ds);
                return ds;
            }
        }
        public DataSet getVidhayakWiseWorkDataSet()
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("sp_GetVidhayakWiseWork", con);
                if (this.optMode == "allEmployeeReport")
                {
                    da.SelectCommand.CommandTimeout = 0;
                }

                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@districtId", this.districtId);
                da.SelectCommand.Parameters.AddWithValue("@yearId", this.yearId);
                DataSet ds = new DataSet();

                da.Fill(ds);
                return ds;
            }
        }
        public DataSet getMLAWiseWorkDataSet()
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("sp_getMLAWiseWork", con);
                if (this.optMode == "allEmployeeReport")
                {
                    da.SelectCommand.CommandTimeout = 0;
                }

                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@seatId", this.seatId);
                da.SelectCommand.Parameters.AddWithValue("@vidhayakName", this.vidyakName);
                da.SelectCommand.Parameters.AddWithValue("@yearId", this.yearId);
                da.SelectCommand.Parameters.AddWithValue("@optMode", this.optMode);
                da.SelectCommand.Parameters.AddWithValue("@workId", this.workId);
                DataSet ds = new DataSet();

                da.Fill(ds);
                return ds;
            }
        }
    }
}