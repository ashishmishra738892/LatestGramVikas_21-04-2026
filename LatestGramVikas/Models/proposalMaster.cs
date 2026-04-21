using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class proposalMaster : commonClass, ICommon
    {
       public int proposalId { get; set;}
       
        public int projectId { get; set;}
       public string proposalDetails    {get; set;}
        public string guidDetail { get; set; }
        public string remarks { get; set; }
        public string proposalFile { get; set; }

        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("proposalMasterSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@createdBy", this.createdBy);
                da.SelectCommand.Parameters.AddWithValue("@proposalID", this.proposalId);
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
                SqlCommand cmd = new SqlCommand("proposalMasterSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@proposalId", this.proposalId);
                cmd.Parameters.AddWithValue("@proposalFile", this.proposalFile); 
                cmd.Parameters.AddWithValue("@projectId", this.projectId);
                cmd.Parameters.AddWithValue("@proposalDetails", this.proposalDetails);
                cmd.Parameters.AddWithValue("@guid", this.guidDetail);
                cmd.Parameters.AddWithValue("@remarks", this.remarks);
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
                    this.proposalDetails = dr["proposalDetails"].ToString();
                    this.proposalFile = dr["proposalFile"].ToString();
                    this.guidDetail = dr["guid"].ToString();
                    this.remarks = dr["remarks"].ToString();
                    this.projectId = Convert.ToInt32(dr["projectId"].ToString());
                    this.proposalId = Convert.ToInt32(dr["proposalId"].ToString());
                   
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