using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class userMaster : commonClass, ICommon
    {
       public int UserId { get; set;}      
       public string UserName { get; set;}
       public int roleId { get; set; }
       public int RestaurentId { get; set; }
       public int OutletId { get; set; }
       public bool isRestaurentUser { get; set; } 
       public bool isActive { get; set; }
        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("userProfileSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;

                da.SelectCommand.Parameters.AddWithValue("@UserId", this.UserId);
                da.SelectCommand.Parameters.AddWithValue("@OutletId", this.OutletId);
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
                SqlCommand cmd = new SqlCommand("userProfileSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@UserId", this.UserId);               
                cmd.Parameters.AddWithValue("@UserName", this.UserName);
                cmd.Parameters.AddWithValue("@roleId", this.roleId);
                cmd.Parameters.AddWithValue("@RestaurentId", this.RestaurentId);
                cmd.Parameters.AddWithValue("@OutletId", this.OutletId);
                cmd.Parameters.AddWithValue("@isRestaurentUser", this.isRestaurentUser);
                cmd.Parameters.AddWithValue("@isActive", this.isActive);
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
                    this.UserId = Convert.ToInt32(dr["UserId"].ToString());
                    this.RestaurentId = Convert.ToInt32(dr["RestaurentId"].ToString());
                    this.OutletId = Convert.ToInt32(dr["OutletId"].ToString());
                    this.roleId = Convert.ToInt32(dr["roleId"].ToString());
                    this.UserName = dr["UserName"].ToString();
                    this.isRestaurentUser = Convert.ToBoolean(dr["isRestaurentUser"].ToString());
                    this.isActive = Convert.ToBoolean(dr["isActive"].ToString());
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