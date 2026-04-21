using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class mlaProfileMaster : commonClass, ICommon
    {
       public int contactId { get; set;}
       public string mlaName { get; set;}
        public string mlaArea { get; set; }
        public string year { get; set; }
        public string districtName { get; set; }
        public string contactNo { get; set; }
        public string cugNo { get; set; }
        public string email { get; set; }
        public bool isActive { get; set; }

        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("mlaContactDetailsSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;

                da.SelectCommand.Parameters.AddWithValue("@contactId", this.contactId);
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
                SqlCommand cmd = new SqlCommand("mlaContactDetailsSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@contactId", this.contactId);                
                cmd.Parameters.AddWithValue("@mlaName", this.mlaName);
                cmd.Parameters.AddWithValue("@mlaArea", this.mlaArea);
                cmd.Parameters.AddWithValue("@year", this.year);
                cmd.Parameters.AddWithValue("@districtName", this.districtName);
                cmd.Parameters.AddWithValue("@contactNo", this.contactNo);
                cmd.Parameters.AddWithValue("@cugNo", this.cugNo);
                cmd.Parameters.AddWithValue("@email", this.email);
                cmd.Parameters.AddWithValue("@isActive", this.isActive);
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
                    this.mlaName = dr["mlaName"].ToString();
                    this.mlaArea = dr["mlaArea"].ToString();
                    this.year = dr["year"].ToString();
                    this.districtName = dr["districtName"].ToString();
                    this.contactNo = dr["contactNo"].ToString();
                    this.cugNo = dr["cugNo"].ToString();
                    this.email = dr["email"].ToString();
                    this.isActive = Convert.ToBoolean(dr["isActive"].ToString());
                    this.contactId = Convert.ToInt32(dr["contactId"].ToString());
                    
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