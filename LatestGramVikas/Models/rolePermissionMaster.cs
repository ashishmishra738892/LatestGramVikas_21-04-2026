using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class rolePermissionMaster : commonClass, ICommon
    {
       public int roleId { get; set;}      
       public int permissionId { get; set;}

        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("webpages_Role_PermissionSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;

                da.SelectCommand.Parameters.AddWithValue("@roleId", this.roleId);
                da.SelectCommand.Parameters.AddWithValue("@permissionId", this.permissionId);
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
                SqlCommand cmd = new SqlCommand("webpages_Role_PermissionSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@roleId", this.roleId);               
                cmd.Parameters.AddWithValue("@permissionId", this.permissionId);               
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
                    this.permissionId = Convert.ToInt32(dr["permissionId"].ToString());                  
                    this.roleId = Convert.ToInt32(dr["roleId"].ToString());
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