using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class koshagarLog : commonClass, ICommon
    {
        public int logId { get; set; }
        public string inputJson { get;set;}
        public string outputJson { get; set; }
        public string batchId { get; set; }
        public string treaCode { get; set; }
        public string schemeCode { get;set;}
        public string ddoCode { get;set;}
        public string responseCode { get;set;}
        public string status { get; set; }
      
        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("koshagarLogSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@logId", this.logId);              
                da.SelectCommand.Parameters.AddWithValue("@batchId", this.batchId);
                da.SelectCommand.Parameters.AddWithValue("@treaCode", this.treaCode);               
                da.SelectCommand.Parameters.AddWithValue("@schemeCode", this.schemeCode);
                da.SelectCommand.Parameters.AddWithValue("@ddoCode", this.ddoCode);
                da.SelectCommand.Parameters.AddWithValue("@responseCode", this.responseCode);
                da.SelectCommand.Parameters.AddWithValue("@status", this.status);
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
                SqlCommand cmd = new SqlCommand("koshagarLogSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@logIdC", this.logId);
                cmd.Parameters.AddWithValue("@inputJsonC", this.inputJson);
                cmd.Parameters.AddWithValue("@outputJsonC", this.outputJson);
                cmd.Parameters.AddWithValue("@treaCodeC", this.treaCode);
                cmd.Parameters.AddWithValue("@schemeCodeC", this.schemeCode);
                cmd.Parameters.AddWithValue("@ddoCodeC", this.ddoCode);
                cmd.Parameters.AddWithValue("@batchIdC", this.batchId);
                cmd.Parameters.AddWithValue("@responseCodeC", this.responseCode);
                cmd.Parameters.AddWithValue("@statusC", this.status);                
                cmd.Parameters.AddWithValue("@createdByC", this.createdBy);
                cmd.Parameters.AddWithValue("@ipAddressC", this.ipAddress);
                cmd.Parameters.AddWithValue("@mcAddressC", this.mcAddress);
                cmd.Parameters.AddWithValue("@optModeC", this.optMode); 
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
                   
                    this.logId = Convert.ToInt32(dr["logId"].ToString());
                    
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