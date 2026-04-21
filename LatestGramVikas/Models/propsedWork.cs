using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class newProposedWork : commonClass, ICommon
    {
       public int zoneId { get; set;}
       public int projectId        {get; set;}
        public int architectId { get; set; }
        public long workId { get; set; }
        public int districtId { get; set; }
        public int planId { get; set; }
        public int yearId { get; set; }
        public int workTypeId { get; set; }
        public string workName { get; set; }
        public decimal acceptedMoney { get; set; }
        public decimal financialAcceptedMoney { get; set; }
        public decimal firstEMIRecieved { get; set;}
        public string recentWorkSatus { get; set; }
        public string workOrderNo { get; set; }
        public decimal workCompletedPercentage { get; set; }
        public decimal financialWorkCompletedPercentage { get; set; }

        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("proposedWorkMasterSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;

                da.SelectCommand.Parameters.AddWithValue("@workId", this.workId);
                da.SelectCommand.Parameters.AddWithValue("@zoneId", this.zoneId);
                da.SelectCommand.Parameters.AddWithValue("@districtId", this.districtId);
                da.SelectCommand.Parameters.AddWithValue("@yearId", this.yearId);
                da.SelectCommand.Parameters.AddWithValue("@planId", this.planId);
                da.SelectCommand.Parameters.AddWithValue("@workTypeId", this.workTypeId);
                da.SelectCommand.Parameters.AddWithValue("@projectId", this.projectId);               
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
                SqlCommand cmd = new SqlCommand("proposedWorkMasterSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@zoneId", this.zoneId);
                cmd.Parameters.AddWithValue("@projectId", this.projectId);
                cmd.Parameters.AddWithValue("@workId", this.workId);

                cmd.Parameters.AddWithValue("@districtId", this.districtId);
                cmd.Parameters.AddWithValue("@architectId", this.architectId);
                cmd.Parameters.AddWithValue("@financialWorkCompletedPercentage", this.financialWorkCompletedPercentage);
                cmd.Parameters.AddWithValue("@planId", this.planId);
                cmd.Parameters.AddWithValue("@yearId", this.yearId);

                cmd.Parameters.AddWithValue("@workTypeId", this.workTypeId);
                cmd.Parameters.AddWithValue("@workName", this.workName);
                cmd.Parameters.AddWithValue("@acceptedMoney", this.acceptedMoney);

                cmd.Parameters.AddWithValue("@financialAcceptedMoney", this.financialAcceptedMoney);
                cmd.Parameters.AddWithValue("@firstEMIRecieved", this.firstEMIRecieved);
                cmd.Parameters.AddWithValue("@recentWorkSatus", this.recentWorkSatus);
                cmd.Parameters.AddWithValue("@workOrderNo", this.workOrderNo);
                cmd.Parameters.AddWithValue("@workCompletedPercentage", this.workCompletedPercentage);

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
                    this.workOrderNo = dr["workOrderNo"].ToString();
                    this.recentWorkSatus = dr["recentWorkSatus"].ToString();
                    this.workName = dr["workName"].ToString();

                    this.projectId = Convert.ToInt32(dr["projectId"].ToString());
                    this.architectId = Convert.ToInt32(dr["architectId"].ToString());
                    this.zoneId = Convert.ToInt32(dr["zoneId"].ToString());
                    this.districtId = Convert.ToInt32(dr["districtId"].ToString());
                    this.planId = Convert.ToInt32(dr["planId"].ToString());
                    this.workTypeId = Convert.ToInt32(dr["workTypeId"].ToString());
                    this.yearId = Convert.ToInt32(dr["yearId"].ToString());
                    this.workId = Convert.ToInt64(dr["workId"].ToString());


                    this.acceptedMoney = Convert.ToDecimal(dr["acceptedMoney"].ToString());
                    this.financialAcceptedMoney = Convert.ToDecimal(dr["financialAcceptedMoney"].ToString());
                    this.firstEMIRecieved = Convert.ToDecimal(dr["firstEMIRecieved"].ToString());
                    this.workCompletedPercentage = Convert.ToDecimal(dr["workCompletedPercentage"].ToString());
                    this.financialWorkCompletedPercentage = Convert.ToDecimal(dr["financialWorkCompletedPercentage"].ToString());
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