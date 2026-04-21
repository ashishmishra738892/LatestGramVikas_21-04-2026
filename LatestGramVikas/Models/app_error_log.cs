using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class app_error_log : commonClass, ICommon
    {
       public long id      {get; set;}
       public int projectId { get; set;}
       public string error { get; set;}
       public DateTime errorTime { get; set; }
        public string errorType { get; set; }
        public string errorMessage { get; set; }
        public string errorInnerMessage { get; set; }
        public string errorNumber { get; set; }
        public string errorStatus { get; set; }

        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("app_error_logSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;

                da.SelectCommand.Parameters.AddWithValue("@id", this.id);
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
                SqlCommand cmd = new SqlCommand("app_error_logSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@id", this.id);
                cmd.Parameters.AddWithValue("@projectId", this.projectId);
                cmd.Parameters.AddWithValue("@error", this.error);
                cmd.Parameters.AddWithValue("@errorInnerMessage", this.errorInnerMessage);
                cmd.Parameters.AddWithValue("@errorMessage", this.errorMessage);
                cmd.Parameters.AddWithValue("@errorType", this.errorType);
                cmd.Parameters.AddWithValue("@errorNumber", this.errorNumber);



                cmd.Parameters.AddWithValue("@createdBy", this.createdBy);              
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
                    this.error= dr["error"].ToString();
                    this.projectId = Convert.ToInt32(dr["projectId"].ToString());
                    this.errorTime = Convert.ToDateTime(dr["errorTime"].ToString());
                    this.errorInnerMessage = dr["errorInnerMessage"].ToString();
                    this.errorMessage = dr["errorMessage"].ToString();
                    this.errorType = dr["errorType"].ToString();
                    this.errorNumber = dr["errorNumber"].ToString();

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