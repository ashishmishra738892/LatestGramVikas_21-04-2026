using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class budgetMaster : commonClass, ICommon
    {
        public int projectId { get; set; }
        public long budgetId { get;set;}
        public int zoneId { get; set; }
        public int districtId { get; set; }
        public int seatTypeId { get; set; }
        public int  seatId        {get;set;}
        public int financialYearId  {get;set;}
        public int electionYearId   {get;set;}
        public int installmentId { get; set; }
        public decimal allotedAmount     {get;set;}
        public decimal lastYearRemainingAmount { get; set; }
        public decimal lastYearRemainingAmountUsed { get; set; }
        public decimal lastYearRemainingAmountUnUsed { get; set; }
        public string goNo { get; set; }
        public string vidhayakName { get; set; }
        public DateTime allotedOnDate { get; set; }

        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("budgetMasterSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@projectId", this.projectId);
                da.SelectCommand.Parameters.AddWithValue("@budgetId", this.budgetId);
                da.SelectCommand.Parameters.AddWithValue("@seatId", this.seatId);
                da.SelectCommand.Parameters.AddWithValue("@zoneId", this.zoneId);
                da.SelectCommand.Parameters.AddWithValue("@districtId", this.districtId);               
                da.SelectCommand.Parameters.AddWithValue("@financialYearId", this.financialYearId);
                da.SelectCommand.Parameters.AddWithValue("@electionYearId", this.electionYearId);
                da.SelectCommand.Parameters.AddWithValue("@createdBy", this.createdBy);
                da.SelectCommand.Parameters.AddWithValue("@optMode", this.optMode);


                DataSet ds = new DataSet();
                da.Fill(ds);
                return ds;
            }
        }

        public void save(out string message)
        {
            string connectionString = conClass.connectString;

            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlCommand cmd = new SqlCommand("budgetMasterSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@seatId", this.seatId);
                cmd.Parameters.AddWithValue("@projectId", this.projectId);
                cmd.Parameters.AddWithValue("@budgetId", this.budgetId);

                cmd.Parameters.AddWithValue("@zoneId", this.zoneId);
                cmd.Parameters.AddWithValue("@districtId", this.districtId);
                cmd.Parameters.AddWithValue("@seatTypeId", this.seatTypeId);
                cmd.Parameters.AddWithValue("@installmentId", this.installmentId);
                cmd.Parameters.AddWithValue("@lastYearRemainingAmount", this.lastYearRemainingAmount);
                cmd.Parameters.AddWithValue("@lastYearRemainingAmountUsed", this.lastYearRemainingAmountUsed);
                cmd.Parameters.AddWithValue("@lastYearRemainingAmountUnUsed", this.lastYearRemainingAmountUnUsed);
                cmd.Parameters.AddWithValue("@goNo", this.goNo);
                if (this.allotedOnDate.ToString().Contains("000") || this.allotedOnDate.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@allotedOnDate", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@allotedOnDate", this.allotedOnDate);

                }
               
                cmd.Parameters.AddWithValue("@financialYearId", this.financialYearId);
                cmd.Parameters.AddWithValue("@electionYearId", this.electionYearId);
                cmd.Parameters.AddWithValue("@allotedAmount", this.allotedAmount);
                cmd.Parameters.AddWithValue("@createdBy", this.createdBy);
                cmd.Parameters.AddWithValue("@ipAddress", this.ipAddress);
                cmd.Parameters.AddWithValue("@mcAddress", this.mcAddress);
                cmd.Parameters.AddWithValue("@optMode", this.optMode);             


                cmd.Parameters.Add("@msg", System.Data.SqlDbType.NVarChar, 250);
                cmd.Parameters["@msg"].Direction = ParameterDirection.Output;
                 
                con.Open();
                cmd.ExecuteNonQuery();

                message = cmd.Parameters["@msg"].Value.ToString();
                 
            }
        }

        public bool getObject()
        {
           
            DataSet ds = new DataSet();
            ds = getDataSet();
            if (ds.Tables.Count > 0)
            {
                if (ds.Tables[0].Rows.Count > 0)
                {
                    DataRow dr = ds.Tables[0].Rows[0];
                    this.goNo = (dr["goNo"].ToString());
                    this.vidhayakName = (dr["vidhayakName"].ToString());
                    this.allotedOnDate = dr["allotedOnDate"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["allotedOnDate"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");
                    this.allotedAmount = Convert.ToDecimal(dr["allotedAmount"].ToString());
                    this.budgetId = Convert.ToInt64(dr["budgetId"].ToString());
                    this.zoneId = Convert.ToInt32(dr["zoneId"].ToString());
                    this.districtId = Convert.ToInt32(dr["districtId"].ToString());
                    this.seatTypeId = Convert.ToInt32(dr["seatTypeId"].ToString());
                    this.projectId = Convert.ToInt32(dr["projectId"].ToString());
                    this.seatId = Convert.ToInt32(dr["seatId"].ToString());                    
                    this.financialYearId = Convert.ToInt32(dr["financialYearId"].ToString());
                    this.electionYearId = Convert.ToInt32(dr["electionYearId"].ToString());
                    this.installmentId = Convert.ToInt32(dr["installmentId"].ToString());
                    this.lastYearRemainingAmount = Convert.ToDecimal(dr["lastYearRemainingAmount"].ToString());
                    this.lastYearRemainingAmountUsed = Convert.ToDecimal(dr["lastYearRemainingAmountUsed"].ToString());
                    this.lastYearRemainingAmountUnUsed = Convert.ToDecimal(dr["lastYearRemainingAmountUnUsed"].ToString());


                    return true;
                }
                else
                {
                    return false;
                }
            }
            else
            {
                return false;
            }
        }

       
    }
}