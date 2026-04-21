using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Net;
using System.Reflection.Emit;
using System.Web;

namespace GramVikas.Models
{
    public class DtoDTransferMaster : commonClass, ICommon
    {
       public int DtoDTransferId { get; set;}
       public int projectId        {get; set;}
        public int distrcitIdSender { get; set; }
        public int distrcitIdRec { get; set; }
        public int yearId { get; set; }
        public decimal amount { get; set; }
        public string DtoDTransferDetails { get; set;}

        public string batchId { get; set; }
        public string token { get; set; }
        public string transactionId { get; set; }
        public DateTime transferDate { get; set; }

        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("DtoDTransferMasterSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@createdBy", this.createdBy);
                da.SelectCommand.Parameters.AddWithValue("@DtoDTransferID", this.DtoDTransferId);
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
                SqlCommand cmd = new SqlCommand("DtoDTransferMasterSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@DtoDTransferId", this.DtoDTransferId);
                cmd.Parameters.AddWithValue("@projectId", this.projectId);
                cmd.Parameters.AddWithValue("@DtoDTransferDetails", this.DtoDTransferDetails);
                cmd.Parameters.AddWithValue("@transactionId", this.transactionId);
                cmd.Parameters.AddWithValue("@token", this.token);
                cmd.Parameters.AddWithValue("@batchId", this.batchId);
                cmd.Parameters.AddWithValue("@yearId", this.yearId);
                
                cmd.Parameters.AddWithValue("@amount", this.amount);
                cmd.Parameters.AddWithValue("@distrcitIdSender", this.distrcitIdSender);
                cmd.Parameters.AddWithValue("@distrcitIdRec", this.distrcitIdRec);
                
   
	
	
   
                if (this.transferDate.ToString().Contains("000") || this.transferDate.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@transferDate", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@transferDate", this.transferDate);

                }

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
                    this.token = dr["token"].ToString();
                    this.transactionId = dr["transactionId"].ToString();
                    this.batchId = dr["batchId"].ToString();
                    this.yearId = Convert.ToInt32(dr["yearId"].ToString());
                    this.DtoDTransferDetails = dr["DtoDTransferDetails"].ToString();
                    this.DtoDTransferId = Convert.ToInt32(dr["DtoDTransferId"].ToString());
                    this.projectId = Convert.ToInt32(dr["projectId"].ToString());
                    this.distrcitIdRec = Convert.ToInt32(dr["distrcitIdRec"].ToString());
                    this.distrcitIdSender = Convert.ToInt32(dr["distrcitIdSender"].ToString());
                    this.amount = Convert.ToDecimal(dr["amount"].ToString());
                    this.transferDate = dr["transferDate"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["transferDate"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");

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